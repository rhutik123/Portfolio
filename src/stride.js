const clamp = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

// Use viewport heights per second to give phones and desktops a similar
// threshold. A slightly slower release bridges gaps between wheel events.
export function blendRun(current, distance, elapsed, height) {
  if (elapsed <= 0 || height <= 0) return current
  const speed = Math.abs(distance) * 1000 / (elapsed * height)
  const target = smooth(clamp((speed - 0.5) / 1.15))
  const duration = target > current ? 85 : 145
  return mix(current, target, 1 - Math.exp(-elapsed / duration))
}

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
function gait(contacts, phase, x, y, width, settle, direction, run) {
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
  const flat = previous.y === plant.y && next.y === plant.y
  const descent = next.y >= previous.y
  // Finish an interrupted stair step along the same arc, keeping the
  // supporting boot locked. The return route traverses that arc uphill.
  const phaseU = flat ? u : mix(u, u < 0.5 ? 0 : 1, settle)
  const down = descent ? phaseU : 1 - phaseU
  const high = descent ? previous : next
  const low = descent ? next : previous
  const lift = 16 * phaseU ** 2 * (1 - phaseU) ** 2
  const crossing = flat ? smooth(phaseU) : smooth(clamp((down - 0.06) / 0.78))
  // Clear each lip before lowering the sole. On ascent the toe lifts
  // before moving forward, rather than cutting through the riser.
  const footHeight = high.y
    + (plant.y - high.y) * smooth(clamp((down - 0.42) / 0.3))
    + (low.y - plant.y) * smooth(clamp((down - 0.72) / 0.28))
  // A run has a short airborne interval between contacts. Only allow it
  // between level treads, keeping a planted foot throughout stair travel.
  const boundary = u < 0.5 ? i : i + 1
  const level = contacts[boundary - 2]?.y === plant.y &&
    contacts[boundary - 1]?.y === plant.y &&
    contacts[boundary + 1]?.y === plant.y &&
    contacts[boundary]?.y === plant.y
  const flight = level ? run * 6 * smooth(clamp(1 - Math.min(u, 1 - u) / 0.19)) : 0
  const swing = {
    x: (mix(high.x, low.x, crossing) - x) * scale,
    y: (footHeight - y) * scale - lift * (flat ? 10 + 12 * run : 9 + 4 * run) - flight,
    angle: lift * (flat ? 14 + 18 * run : 9 + 5 * run) * Math.cos(Math.PI * phaseU) * direction,
  }
  const stance = {
    x: (plant.x - x) * scale,
    y: (plant.y - y) * scale - flight,
    angle: 0,
  }
  const feet = i % 2 ? [swing, stance] : [stance, swing]
  const facing = plant.facing
  // A quadratic blend through the contact heights gives the hips a
  // continuous velocity as each foot takes the weight of the body.
  const support = plant.y
    + 0.5 * (previous.y - plant.y) * (1 - phaseU) ** 2
    + 0.5 * (next.y - plant.y) * phaseU ** 2
  const rise = (next.y - previous.y) * scale * direction
  const slope = Math.min(1, Math.abs(rise) / 36)
  const weight = 1 - settle
  const effort = run * weight
  const arc = 32 - 10 * slope + run * (34 - 12 * slope)
  const armSwing = (i % 2 ? -1 : 1) * Math.cos(Math.PI * u) * arc
  if (settle > 0) {
    // Reassign identical boots in place to keep each ankle under its hip.
    if ((feet[0].x - feet[1].x) * facing < 0) feet.reverse()
    if (flat) {
      feet.forEach((foot, index) => {
        foot.x = mix(foot.x, (index ? -18 : 18) * facing, settle)
        foot.y *= weight
        foot.angle *= weight
      })
    }
  }
  return {
    feet,
    // Keep the torso on a broader arc than the short off-ground interval.
    supportY: (support - y) * scale - run * weight * (flat ? 2 : 0),
    contact: flight === 0 ? plant : null,
    lean: effort * 10 + (1.5 + slope * (rise < 0 ? 5 : 1.5)) * lift * weight,
    armSwing: mix(armSwing, 36, settle),
    facing: plant.facing,
    air: 0,
    bend: 0,
    bounce: lift * weight * (1 - 1.65 * run),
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

// Limit the visual cadence on long flat runs. The camera still follows the
// page exactly. Rejoin the nearest matching two-step cycle when slowing down.
export function runPhase(state, stride, elapsed, direction) {
  if (state.last == null) state.phase = stride
  else {
    const distance = (stride - state.last) * direction
    const limit = Math.min(0.21, elapsed * 0.006)
    const error = (stride - state.phase) * direction
    const nearest = error - 2 * Math.round(error / 2)
    // If the visual step is ahead, ease back without freezing a raised boot.
    const advance = distance > limit ? limit
      : Math.max(distance * 0.6, Math.min(limit, nearest))
    state.phase += direction * advance
  }
  state.last = stride
  return state.phase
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
  return (t, settle = 0, direction = 1, run = 0, cadence, elapsed = 0) => {
    const distance = clamp(t) * total
    const s =
      segments.find((s) => s.start + s.distance >= distance) ?? segments.at(-1)
    const u = clamp((distance - s.start) / (s.distance || 1))
    const jump = s.mode === 'jump'
    const travel = jump ? clamp((u - 0.14) / 0.74) : u
    const x = mix(s.from[0], s.to[0], travel)
    const y = mix(s.from[1], s.to[1], jump ? travel * travel : travel)
    if (cadence === null) return { x, y }
    const size = sizeAt(distance)
    let pose
    const walking = s.mode === 'walk' && s.count && t > 0 && t < 1
    if (cadence && !walking) cadence.last = null
    if (jump) pose = leap(u)
    else if (walking) {
      let phase = s.first
      while (phase < s.first + s.count - 1) {
        const step = s.contacts[phase]
        if ((x - step.x) * step.facing < step.run / 2) break
        phase++
      }
      const step = s.contacts[phase]
      const stride = phase + clamp(0.5 + ((x - step.x) * step.facing) / step.run)
      // Ease out before a lift, jump or other break in the walking surface.
      const ramp = smooth(clamp(Math.min(stride, s.contacts.length - stride)))
      const flatRun = cadence && s.from[1] === s.to[1] && run > 0.25 &&
        stride > s.first + 1 && stride < s.first + s.count - 1
      if (cadence && (!flatRun || cadence.segment !== s)) {
        cadence.last = null
        cadence.segment = s
      }
      pose = gait(
        s.contacts,
        stride,
        x,
        y,
        size,
        settle,
        direction,
        run * ramp,
      )
      if (flatRun) {
        // Swap the leading foot when the rig turns in the middle of a run.
        if (cadence.last != null && cadence.direction !== direction) cadence.phase += 1
        cadence.direction = direction
        const cycle = runPhase(cadence, stride, elapsed, direction)
        const blend = smooth(clamp((run - 0.25) / 0.45)) *
          smooth(clamp(Math.min(stride - s.first - 1, s.first + s.count - stride - 1)))
        // Sample an even pair away from segment edges, preserving hip order.
        if (blend > 0 && s.count >= 6) {
          const sample = s.first + 2 + ((cycle - s.first) % 2 + 2) % 2
          const anchor = s.contacts[Math.floor(sample)]
          const localX = anchor.x + (sample % 1 - 0.5) * anchor.run * anchor.facing
          const paced = gait(s.contacts, sample, localX, y, anchor.run / 0.42, settle, direction, run)
          for (const key of ['armSwing', 'lean', 'bounce', 'supportY'])
            pose[key] = mix(pose[key], paced[key], blend)
          pose.feet.forEach((foot, i) => {
            for (const key of ['x', 'y', 'angle'])
              foot[key] = mix(foot[key], paced.feet[i][key], blend)
          })
        }
      }
    } else pose = rest()
    if (direction < 0) {
      pose.facing *= -1
      // Preserve world-space contacts on the stairs. Swap the hips instead
      // of reflecting the boots onto different treads.
      if (walking) pose.feet.reverse()
      else for (const foot of pose.feet) foot.x *= -1
    }
    return { x, y, size, pose }
  }
}

// Scroll chooses the destination, but elapsed time carries the courier
// across the gap. Keep a small dead band to ignore touchpad jitter.
export function jumpTarget(scrollY, start, end, onRoof) {
  const progress = (scrollY - start) / (end - start)
  if (progress <= 0) return { target: scrollY, onRoof: false }
  if (progress >= 1) return { target: scrollY, onRoof: true }
  const forward = progress >= (onRoof ? 0.08 : 0.18)
  return { target: forward ? end : start, onRoof: forward }
}

// Filter wheel pulses without creating an intermediate target in mid-air.
export function filterScroll(filtered, scroll, target, elapsed, start, end) {
  if (Math.min(scroll, target) < end && Math.max(scroll, target) > start) return target
  const next = mix(filtered, target, 1 - Math.exp(-elapsed / 60))
  return Math.abs(next - target) < 0.15 ? target : next
}

export function advanceCamera(scroll, target, elapsed, start, end) {
  const next = mix(scroll, target, 1 - Math.exp(-elapsed / 55))
  // Cross the jump at a steady pace in either direction. The path itself
  // supplies the crouch, arc and landing. Fast navigation can skip the gap.
  if (scroll < end && target >= end && next >= start && next < end) {
    return Math.min(end, Math.max(start, scroll) + (end - start) * elapsed / 540)
  }
  if (scroll > start && target <= start && next <= end && next > start) {
    return Math.max(start, Math.min(end, scroll) - (end - start) * elapsed / 540)
  }
  return Math.abs(next - target) < 0.25 ? target : next
}
