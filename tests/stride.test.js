import test from 'node:test'
import assert from 'node:assert/strict'
import { advanceCamera, blendRun, filterScroll, jumpTarget, planStride, runPhase, treadCount } from '../src/stride.js'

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

test('stopping mid-stride plants both boots and removes the walking bounce', () => {
  const path = planStride([[0, 0], [910, 0]], 130, 76)
  for (const t of [0.13, 0.27, 0.49, 0.72, 0.97]) {
    const { pose } = path(t, 1)
    assert.equal(pose.bounce, 0)
    assert.ok(pose.feet.every(f => f.y === 0 && f.angle === 0))
    assert.equal(Math.abs(pose.feet[0].x - pose.feet[1].x), 36)
    assert.ok(path(t, 0.5).pose.bounce < path(t).pose.bounce)
  }
})

test('resting on stairs keeps both boots level on their own treads', () => {
  for (const dx of [280, -280]) {
    const path = planStride([[0, 0], [dx, 180]], 85, 95)
    for (const t of [0.13, 0.29, 0.45, 0.78]) {
      const frame = path(t, 1)
      for (const i of [0, 1]) {
        const [x, y] = worldFoot(frame, i)
        assert.ok(Math.abs(y - Math.floor(x / dx * 10) * 18) < 1e-6)
        assert.ok(frame.pose.feet[i].angle === 0)
      }
    }
  }
})

test('idle boots line up with their hips through both halves of every step', () => {
  for (const dx of [-560, 560]) {
    for (const dy of [0, 360, -360]) {
      const path = planStride([[0, 0], [dx, dy]], 95, 70)
      for (let n = 1; n < 500; n++) {
        const { feet, facing } = path(n / 500, 1).pose
        assert.ok((feet[0].x - feet[1].x) * facing > 0)
        assert.ok(feet.every(foot => foot.angle === 0))
      }
    }
  }
})

test('a stopped scroll completes the jump without changing the browser position', () => {
  for (const elapsed of [8, 16, 33, 50]) {
    let scroll = 100
    const down = jumpTarget(180, 100, 400, false)
    assert.equal(down.target, 400)
    for (let time = 0; time < 600; time += elapsed)
      scroll = advanceCamera(scroll, down.target, elapsed, 100, 400)
    assert.equal(scroll, 400)
    assert.equal(jumpTarget(145, 100, 400, true).target, 400)
    const up = jumpTarget(115, 100, 400, true)
    for (let time = 0; time < 600; time += elapsed)
      scroll = advanceCamera(scroll, up.target, elapsed, 100, 400)
    assert.equal(scroll, 100)
  }
})

test('return trips reverse the courier without moving the stair contacts', () => {
  const path = planStride([[0, 0], [280, 180], [0, 360]], 70, 75)
  for (const t of [0.13, 0.36, 0.64, 0.87]) {
    for (const settle of [0, 0.5, 1]) {
      const forward = path(t, settle)
      const back = path(t, settle, -1)
      assert.equal(back.pose.facing, -forward.pose.facing)
      for (const i of [0, 1])
        assert.deepEqual(worldFoot(back, i), worldFoot(forward, 1 - i))
      if (settle === 1) {
        const { feet, facing } = back.pose
        assert.ok((feet[0].x - feet[1].x) * facing > 0)
      }
    }
  }
})

test('courier faces the hand through the return jump and landing', () => {
  const path = planStride([[0, 0], [100, 200]], 100, 80, { 0: 'jump' })
  for (const t of [1, 0.5, 0]) {
    const { facing, feet } = path(t, 1, -1).pose
    assert.equal(facing, -1)
    assert.ok(feet[0].x < feet[1].x)
  }
})

test('the swinging boot clears each stair edge on descent and ascent', () => {
  for (const dx of [280, -220, 180]) {
    const path = planStride([[0, 0], [dx, 180]], 115, 120)
    for (const direction of [1, -1]) {
      for (let n = 100; n < 900; n++) {
        const frame = path(n / 1000, 0, direction)
        for (const i of [0, 1]) {
          const [x, y] = worldFoot(frame, i)
          const uphillEdge = x - Math.sign(dx) * frame.size * 0.16
          const floor = Math.floor(uphillEdge / dx * 10) * 18
          assert.ok(y <= floor + 1e-6)
        }
      }
    }
  }
})

test('weight transfers continuously between treads in both directions', () => {
  const path = planStride([[0, 0], [280, 180]], 88, 92)
  for (const direction of [1, -1]) {
    function hips(t) {
      const { y, size, pose } = path(t, 0, direction)
      return y + size * (pose.supportY - 3 * pose.bounce) / 100
    }
    for (let step = 2; step < 9; step++) {
      const t = step / 10
      const before = hips(t) - hips(t - 0.0001)
      const after = hips(t + 0.0001) - hips(t)
      assert.ok(Math.abs(before - after) < 0.0001)
    }
  }
})

test('scroll speed blends into and out of a run in either direction', () => {
  for (const ms of [8, 16, 32]) {
    let run = 0
    assert.equal(blendRun(run, ms * 0.25, ms, 800), 0)
    for (let t = 0; t < 400; t += ms) {
      const next = blendRun(run, -ms * 1.5, ms, 800)
      assert.ok(next > run && next - run < 0.32)
      run = next
    }
    assert.ok(run > 0.98)
    assert.ok(blendRun(run, 0, ms, 800) > 0.75)
    for (let t = 0; t < 800; t += ms) run = blendRun(run, 0, ms, 800)
    assert.ok(run < 0.01)
  }
})

test('running adds flight on flat ground and keeps stair support and idle contact', () => {
  for (const direction of [-1, 1]) {
    const path = planStride([[0, 0], [900, 0]], 85, 85)
    const stairs = planStride([[0, 0], [280, 180]], 85, 85)
    let airborne = false
    for (let i = 10; i < 90; i++) {
      const t = i / 100
      const running = path(t, 0, direction, 1).pose
      airborne ||= running.feet.every(f => f.y < 0)
      assert.ok(running.lean > path(t).pose.lean)
      assert.ok(path(t, 1, direction, 1).pose.feet.every(f => f.y === 0))
      const frame = stairs(t, 0, direction, 1)
      assert.ok(frame.pose.feet.some((_, j) => {
        const [x, y] = worldFoot(frame, j)
        return Math.abs(y - Math.floor(x / 28) * 18) < 1e-6
      }))
    }
    assert.ok(airborne)
  }
})

test('regular wheel ticks produce steady camera motion at different refresh rates', () => {
  for (const fps of [30, 60, 120]) {
    const dt = 1000 / fps
    let scroll = 500, filtered = 500
    const speeds = []
    for (let i = 0; i < 2 * fps; i++) {
      const target = 500 + 36 * (1 + Math.floor(i / (fps / 10)))
      filtered = filterScroll(filtered, scroll, target, dt, 100, 300)
      const next = advanceCamera(scroll, filtered, dt, 100, 300)
      if (i >= fps) speeds.push((next - scroll) / dt)
      scroll = next
    }
    const variance = speeds.reduce((v, speed) => v + (speed - 0.36) ** 2, 0) / speeds.length
    assert.ok(Math.sqrt(variance) / 0.36 < 0.15)
    assert.equal(filterScroll(120, 150, 300, dt, 100, 300), 300)
  }
})

test('a fast swipe cannot skip an entire visual step between frames', () => {
  for (const direction of [-1, 1]) {
    const state = {}
    let phase = runPhase(state, 50, 16, direction)
    for (const elapsed of [8, 16, 33, 50, 16, 8]) {
      const next = runPhase(state, state.last + direction * 1.6, elapsed, direction)
      assert.ok((next - phase) * direction > 0)
      assert.ok(Math.abs(next - phase) <= 0.211)
      phase = next
    }
  }
})

test('fast movement respects stair contacts and returns to a flat resting stance', () => {
  const route = planStride([[0, 0], [1200, 0], [1480, 180]], 95, 70)
  const cadence = {}
  for (const direction of [1, -1]) {
    for (const t of [0.22, 0.31, 0.48, 0.62, 0.88, 0.94]) {
      const frame = route(t, 0, direction, 1, cadence, 16)
      if (t > 0.8) assert.deepEqual(frame, route(t, 0, direction, 1))
      assert.equal(frame.pose.facing, direction)
    }
    const parked = route(0.4, 1, direction, 0, cadence, 16)
    assert.ok(parked.pose.feet.every(foot => foot.y === 0))
    assert.equal(cadence.last, null)
  }
})
