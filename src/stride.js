const clamp = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

// The artist and the walker share the same tread layout, including the
// direction of each switchback. A tread begins before its vertical riser.
export function treadCount(dx, dy) {
  return Math.max(1, Math.round(Math.max(Math.abs(dx) / 28, Math.abs(dy) / 18)))
}

function steps(from, to) {
  const dx = to[0] - from[0],
    dy = to[1] - from[1]
  const count = treadCount(dx, dy)
  return Array.from({ length: count }, (_, i) => ({
    x: from[0] + (dx * (i + 0.5)) / count,
    y: from[1] + (dy * i) / count,
    facing: Math.sign(dx),
    run: Math.abs(dx / count),
  }))
}

// The stance boot is fixed in world coordinates through the entire step.
// Only the free boot crosses to the next contact.
function gait(contacts, phase, x, y, width) {
  const i = Math.min(contacts.length - 1, Math.floor(phase))
  const u = phase - i
  const plant = contacts[i]
  const previous = contacts[i - 1] ?? {
    x: plant.x - plant.run * plant.facing,
    y: plant.y,
  }
  const next = contacts[i + 1] ?? {
    x: plant.x + plant.run * plant.facing,
    y: plant.y,
  }
  const scale = 100 / width
  const lift = Math.sin(Math.PI * u)
  const swing = {
    x: (mix(previous.x, next.x, smooth(u)) - x) * scale,
    y:
      (mix(previous.y, next.y, smooth(clamp((u - 0.39) / 0.61))) - y) * scale -
      lift * 13,
    angle: -lift * 14,
  }
  const stance = {
    x: (plant.x - x) * scale,
    y: (plant.y - y) * scale,
    angle: 0,
  }
  return {
    feet: i % 2 ? [swing, stance] : [stance, swing],
    facing: plant.facing,
    air: 0,
    bend: 0,
    bounce: lift,
  }
}

function rest() {
  return {
    feet: [
      { x: 20, y: 0, angle: 0 },
      { x: -20, y: 0, angle: 0 },
    ],
    facing: 1,
    air: 0,
    bend: 0,
    bounce: 0,
  }
}

function leap(u) {
  const pose = rest()
  const flight = clamp((u - 0.14) / 0.74)
  const air = 4 * flight * (1 - flight)
  pose.air = air
  pose.bend =
    u < 0.14
      ? Math.sin((Math.PI * u) / 0.14)
      : u > 0.88
        ? Math.sin((Math.PI * (u - 0.88)) / 0.12)
        : 0
  pose.feet = [
    { x: 20 + air * 10, y: -air * 13, angle: -air * 24 },
    { x: -20 - air * 8, y: -air * 20, angle: 32 * air },
  ]
  return pose
}

export function planStride(points, fromSize, toSize, modes = {}) {
  let total = 0
  const segments = points.slice(1).map((to, index) => {
    const from = points[index]
    const distance = Math.hypot(to[0] - from[0], to[1] - from[1])
    const segment = {
      from,
      to,
      start: total,
      distance,
      mode: modes[index] ?? 'walk',
    }
    total += distance
    return segment
  })
  const stairs = segments
    .filter((s) => s.mode === 'walk' && Math.abs(s.to[1] - s.from[1]) > 0.01)
    .map((s) => {
      const dx = s.to[0] - s.from[0]
      return {
        start: s.start,
        end: s.start + s.distance,
        width: (2.65 * Math.abs(dx)) / treadCount(dx, s.to[1] - s.from[1]),
      }
    })
  function sizeAt(distance) {
    const t = clamp(distance / total)
    let size = mix(fromSize, toSize, t) * (1 - 0.15 * Math.sin(Math.PI * t))
    for (const stair of stairs) {
      const margin = Math.max(0, stair.start - distance, distance - stair.end)
      size = Math.min(size, stair.width + margin * 0.32)
    }
    return size
  }
  let contacts = []
  for (const [index, s] of segments.entries()) {
    if (s.mode !== 'walk') {
      contacts = []
      continue
    }
    s.contacts = contacts
    s.first = contacts.length
    // Shorten steps gradually as the courier recedes into the city.
    if (Math.abs(s.from[1] - s.to[1]) < 0.01) {
      const direction = Math.sign(s.to[0] - s.from[0])
      const runs = []
      let length = 0
      while (length < s.distance) {
        const run = Math.max(1, sizeAt(s.start + length) * 0.42)
        if (runs.length && length + run / 2 > s.distance) break
        runs.push(run)
        length += run
      }
      // Finish each walk with the same leading boot as the idle pose.
      if (
        segments[index + 1]?.mode !== 'walk' &&
        (contacts.length + runs.length) % 2 &&
        runs.length > 1
      ) {
        const last = runs.at(-1)
        if (length > s.distance && runs.length > 2) length -= runs.pop()
        else {
          runs.push(last)
          length += last
        }
      }
      let x = s.from[0]
      for (const raw of runs) {
        const run = (raw * s.distance) / length
        contacts.push({
          x: x + (direction * run) / 2,
          y: s.from[1],
          run,
          facing: direction,
        })
        x += direction * run
      }
    } else contacts.push(...steps(s.from, s.to))
    s.count = contacts.length - s.first
  }
  return (t) => {
    const distance = clamp(t) * total
    const s =
      segments.find((s) => s.start + s.distance >= distance) ?? segments.at(-1)
    const u = clamp((distance - s.start) / (s.distance || 1))
    const jump = s.mode === 'jump'
    const travel = jump ? clamp((u - 0.14) / 0.74) : u
    const x = mix(s.from[0], s.to[0], travel)
    const y = mix(s.from[1], s.to[1], jump ? travel * travel : travel)
    const size = sizeAt(distance)
    let pose
    if (jump) pose = leap(u)
    else if (s.mode === 'walk' && s.count && t > 0 && t < 1) {
      let phase = s.first
      while (phase < s.first + s.count - 1) {
        const step = s.contacts[phase]
        if ((x - step.x) * step.facing < step.run / 2) break
        phase++
      }
      const step = s.contacts[phase]
      pose = gait(
        s.contacts,
        phase + clamp(0.5 + ((x - step.x) * step.facing) / step.run),
        x,
        y,
        size,
      )
    } else pose = rest()
    return { x, y, size, pose }
  }
}
