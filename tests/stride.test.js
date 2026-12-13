import test from 'node:test'
import assert from 'node:assert/strict'
import { planStride, treadCount } from '../src/stride.js'

function worldFoot({ x, y, size, pose }, index) {
  const foot = pose.feet[index]
  return [x + (foot.x * size) / 100, y + (foot.y * size) / 100]
}

test('one boot stays on each tread through scale changes in either direction', () => {
  for (const dx of [263, -263, 310, -310]) {
    const dy = 185
    const count = treadCount(dx, dy)
    const path = planStride(
      [
        [0, 0],
        [dx, dy],
      ],
      44,
      125,
    )
    for (let i = 0; i < count; i++) {
      for (const u of [0.95, 0.6, 0.25, 0.05]) {
        const frame = path((i + u) / count)
        const [x, y] = worldFoot(frame, i % 2)
        assert.ok(Math.abs(x - (dx * (i + 0.5)) / count) < 1e-6)
        assert.ok(Math.abs(y - (dy * i) / count) < 1e-6)
        assert.equal(frame.pose.facing, Math.sign(dx))
        assert.ok(frame.size * 0.32 < Math.abs(dx / count))
      }
    }
  }
})

test('roof stride locks alternating boots and clears the surface', () => {
  const path = planStride(
    [
      [0, 0],
      [1050, 0],
    ],
    160,
    62,
  )
  let last,
    changes = 0
  for (let i = 1; i < 1000; i++) {
    const frame = path(i / 1000)
    const index = frame.pose.feet.findIndex((f) => f.y === 0)
    const [x] = worldFoot(frame, index)
    assert.ok(frame.pose.feet[1 - index].y <= 0)
    if (last?.index === index) assert.ok(Math.abs(x - last.x) < 1e-6)
    else changes++
    last = { index, x }
  }
  assert.ok(changes > 15)
})

test('jump crouches, tucks both feet and lands before the walk', () => {
  const path = planStride(
    [
      [0, 0],
      [300, 400],
      [800, 400],
    ],
    90,
    120,
    { 0: 'jump' },
  )
  assert.ok(path(0.035).pose.bend > 0.99)
  assert.ok(path(0.255).pose.feet.every((f) => f.y < 0))
  assert.ok(path(0.47).pose.bend > 0.99)
  assert.equal(path(0.47).y, 400)
  assert.ok(path(0.47).pose.feet.every((f) => f.y === 0))
})

test('lift travel separates the two walking surfaces', () => {
  const path = planStride(
    [
      [0, 0],
      [250, 0],
      [250, 500],
      [500, 500],
    ],
    60,
    80,
    { 1: 'lift' },
  )
  for (const t of [0.24, 0.25, 0.5, 0.75, 0.76]) {
    const { pose } = path(t)
    assert.ok(pose.feet.every((f) => Math.abs(f.y) < 15))
  }
})
