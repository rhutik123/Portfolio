import { bindCourier } from './Courier'
import { planStride } from './stride'
import { useLayoutEffect, useState } from 'react'

// Each stop owns the scroll budget for its outgoing journey.
export const stops = [
  ['hero', 'Home', 1.32, 0.8],
  ['intro', 'About', 1.38, 0.55],
  ['skills', 'Skills', 2.35],
  ['lab', 'Server room', 1.45],
  ['work', 'Work', 1.9],
  ['experience', 'Experience', 2.45],
  ['education', 'Education', 3.1],
  ['contact', 'Contact', 1, 0.25],
].map(([id, label, travel, foliage = 0]) => ({ id, label, travel, foliage }))
const clamp = (n) => Math.max(0, Math.min(1, n))
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)
// Keep the original scroll distance up to touchdown or train exit.
// Only stretch the walking part, so reversing the scroll retraces each step.
function walkingPace(view, start = 0, factor = 1.85) {
  const original = view.travel
  const walkStart = original * (0.1 + 0.9 * start)
  view.travel = Math.round(walkStart + (original - walkStart) * factor)
  view.progress = (distance) =>
    distance <= walkStart
      ? clamp((distance / original - 0.1) / 0.9)
      : mix(start, 1, clamp((distance - walkStart) / (view.travel - walkStart)))
}
const translate = (x, y) => 'translate3d(' + x + 'px,' + y + 'px,0)'

function planCity(views, w, h) {
  const [hero, intro, skills, lab, work, station, education, contact] = views
  const roof = hero.height - h * 0.09
  const gap = Math.max(165, Math.min(w * 0.14, h * 0.19))
  const liftWidth = Math.max(130, w * 0.13)
  const drop = Math.min(175, h * 0.19)
  hero.x = hero.y = 0
  intro.x = w
  intro.y = roof - intro.feet
  const cableStart = 2 * w
  skills.x = cableStart + Math.max(gap, w * 0.49)
  skills.y = roof - skills.feet
  lab.x = skills.x + w + gap * 2
  work.x = lab.x + w
  const deck = skills.y + skills.height - h * 0.07
  lab.y = deck - lab.feet
  work.y = deck - work.feet
  const liftX = work.x + w + liftWidth / 2
  station.x = work.x + w + liftWidth
  const platform = deck + Math.max(h * 0.53, 300)
  station.y = platform - station.feet
  const exit = station.x + w * 4.25
  const rideLength = exit - station.x - station.trainEnd - 22
  const street = platform + drop
  education.x = station.x + rideLength / 2 + station.center - education.center
  education.y = platform - education.feet
  contact.x = exit + drop * 1.65 + 48
  contact.y = street - contact.feet
  for (const v of views) v.anchor = [v.x + v.center, v.y + v.feet]
  const bottom = Math.max(street, platform, deck) + h
  const corner = skills.x + w * 0.94
  const city = {
    width: contact.x + w * 2,
    height: bottom,
    cableStart,
    cableEnd: skills.x,
    stationX: station.x,
    roofs: [
      [0, roof, cableStart, deck + 36],
      [skills.x, roof, corner, deck + 36],
      [skills.x, deck, liftX, bottom],
      [exit + drop * 1.65, street, contact.x + w * 2, bottom],
    ],
    liftX,
    liftWidth,
    deck,
    platform,
    exit,
    trainHeight: station.trainHeight,
    rideLength,
    rideEnd:
      rideLength /
      2 /
      (exit -
        education.anchor[0] +
        Math.hypot(drop * 1.65, drop) +
        48 +
        contact.center),
    lampScale: Math.max(0.44, Math.min(1, station.trainHeight / 180)),
    flights: [],
  }
  // Flat turnarounds keep the rail ends and the courier on the same floor.
  const stairWidth = lab.x - corner
  city.stairWidth = stairWidth
  const count = Math.max(
    3,
    2 * Math.ceil(((deck - roof) / ((stairWidth - 96) * 0.82) - 1) / 2) + 1,
  )
  const workshopSteps = []
  for (let i = 0; i < count; i++) {
    const goingRight = i % 2 === 0
    const start = [goingRight ? corner : lab.x, mix(roof, deck, i / count)]
    const end = [goingRight ? lab.x : corner, mix(roof, deck, (i + 1) / count)]
    const landing = goingRight ? 48 : -48
    const foot = [start[0] + landing, start[1]]
    const base = [end[0] - landing, end[1]]
    city.flights.push([start, foot], [foot, base], [base, end])
    workshopSteps.push(foot, base)
    if (i < count - 1) workshopSteps.push([end[0] - landing * 0.42, end[1]])
  }
  const exitSteps = [
    [exit, platform],
    [exit + drop * 1.65, street],
  ]
  city.flights.push(exitSteps)
  function route(from, to, via = [], modes = {}) {
    from.path = planStride(
      [from.anchor, ...via, to.anchor],
      from.size,
      to.size,
      modes,
    )
  }
  route(hero, intro, [[w * 0.99, roof]], { 0: 'jump' })
  const jumpLength = Math.hypot(w * 0.99 - hero.center, roof - hero.feet)
  const landing = jumpLength / (jumpLength + intro.anchor[0] - w * 0.99)
  // Inverse of smoothstep gives the scroll position at the landing.
  walkingPace(hero, 0.5 - Math.sin(Math.asin(1 - 2 * landing) / 3))
  walkingPace(intro)
  walkingPace(skills, 0, 2.2)
  walkingPace(work, 0, 1.65)
  walkingPace(lab)
  walkingPace(station, 0, 1)
  walkingPace(education, 0.71)
  route(
    intro,
    skills,
    [
      [cableStart, roof],
      [skills.x, roof],
    ],
    { 1: 'cable' },
  )
  route(skills, lab, workshopSteps)
  route(lab, work)
  route(
    work,
    station,
    [
      [liftX, deck],
      [liftX, platform],
    ],
    { 1: 'lift' },
  )
  route(station, education, [], { 0: 'ride' })
  route(
    education,
    contact,
    [[station.anchor[0] + rideLength, platform], ...exitSteps],
    { 0: 'ride' },
  )
  contact.path = () => education.path(1)
  return city
}

export function useCamera() {
  const [active, setActive] = useState(0)
  const [city, setCity] = useState(null)
  useLayoutEffect(() => {
    const workIndex = stops.findIndex((s) => s.id === 'work')
    const main = document.querySelector('main')
    const world = main.querySelector('.world')
    const skills = main.querySelector('.skills')
    const scenes = [...world.querySelectorAll('section')]
    const markers = stops.map((s) => document.getElementById(s.id))
    const traveler = main.querySelector('.traveler')
    const poseCourier = bindCourier(traveler)
    const train = main.querySelector('.station .train')
    const leaves = main.querySelector('.leaves')
    const skyline = main.querySelector('.skyline')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let trainHeight,
      layout,
      positions = [],
      width,
      height,
      frame,
      previous = -1
    let scroll = window.scrollY,
      lastTime = 0

    function paint(now) {
      frame = 0
      if (motion.matches) {
        setActive(
          Math.max(
            0,
            scenes.findLastIndex(
              (s) => s.getBoundingClientRect().top <= innerHeight * 0.4,
            ),
          ),
        )
        return
      }
      const target = Math.max(0, window.scrollY)
      const elapsed = Math.min(50, now - lastTime)
      lastTime = now
      scroll = mix(scroll, target, 1 - Math.exp(-elapsed / 68))
      if (Math.abs(target - scroll) < 0.25) scroll = target
      else requestPaint()

      const index = Math.max(
        0,
        positions.findLastIndex((p) => p.start <= scroll),
      )
      const a = positions[index],
        b = positions[index + 1] || a
      const distance = scroll - a.start - a.extra
      const elapsedTravel = distance / a.originalTravel
      // On short screens the Skills list extends below its rooftop. Pan
      // back to the waiting courier before the first step of the descent.
      const reading =
        Math.min(a.extra, Math.max(0, scroll - a.start)) *
        (a.id === 'skills' ? 1 - ease(clamp(elapsedTravel / 0.1)) : 1)
      const progress = a === b ? 0 : a.progress(distance)
      // The train stays parked while the doors open, the courier steps
      // inside and the doors close. The same sequence unwinds on return.
      const leaving = a.id === 'experience',
        arriving = a.id === 'education'
      const dwell = leaving
        ? progress / 0.28
        : arriving
          ? (0.71 - progress) / 0.2
          : 0
      const door = ease(clamp(Math.min(dwell, 1 - dwell) * 4))
      const boarding = ease(clamp((dwell - 0.25) * 2))
      let t = ease(progress)
      if (leaving) t = ease(clamp((progress - 0.28) / 0.72))
      if (arriving)
        t =
          progress < 0.71
            ? layout.rideEnd * ease(clamp(progress / 0.51))
            : mix(layout.rideEnd, 1, ease((progress - 0.71) / 0.29))
      const current = t < 0.5 ? index : index + 1
      if (previous !== current) {
        scenes.forEach((scene, i) => {
          scene.inert = i !== current
        })
        setActive(current)
        previous = current
      }

      const wave = Math.sin(Math.PI * t)
      main.style.setProperty('--journey', (index + t) / (stops.length - 1))
      const zoom = 1 - wave * wave * (width < 700 ? 0.12 : 0.19)
      const { x: cx, y: cy, size: worldSize, pose } = a.path(t)
      if (cx > layout.cableStart && cx < layout.cableEnd) {
        const phase =
          (cx - layout.cableStart) / (layout.cableEnd - layout.cableStart)
        pose.bend = 0.55 * Math.sin(phase * Math.PI)
      }
      if (boarding > 0 && boarding < 1) {
        const step = Math.sin(Math.PI * boarding)
        pose.feet[1].y = -step * 16
        pose.feet[1].x += step * 14
        pose.bounce = step
      }
      poseCourier(pose)
      // Smooth out the switchbacks for the camera only. Keep the feet on
      // the actual path, and frame both landmarks during each crossing.
      const { x: beforeX, y: beforeY } = a.path(t - 0.11)
      const { x: afterX, y: afterY } = a.path(t + 0.07)
      const followX = (beforeX + 2 * cx + afterX) / 4
      const followY = (beforeY + 2 * cy + afterY) / 4
      const desiredX = mix(a.center, b.center, t)
      const desiredY = mix(a.feet - reading, b.feet, t)
      const size = worldSize * zoom
      const cameraX = mix(mix(a.x, b.x, t), followX - desiredX, wave * 0.72)
      // Constrain the lens rather than sliding the courier off its stair.
      const range = (width / 2 - size * 0.64 - 6) / zoom
      const centered = cx - width / 2
      const x = Math.max(centered - range, Math.min(centered + range, cameraX))
      const y = mix(mix(a.y + reading, b.y, t), followY - desiredY, wave * 0.85)
      const offsetX = (width * (1 - zoom)) / 2 - x * zoom
      const cable = clamp(
        (cx - layout.cableStart) / (layout.cableEnd - layout.cableStart),
      )
      const ground =
        (cy + 4 * 36 * cable * (1 - cable)) * zoom - pose.air * height * 0.14
      const ideal = (height * (1 - zoom)) / 2 - y * zoom
      const offsetY = Math.max(
        size * 1.52 + 6 - ground - reading * (1 - t),
        Math.min(
          height - 7 - ground + (a.extra - reading) * (1 - t) + b.extra * t,
          ideal,
        ),
      )
      world.style.transform =
        translate(offsetX, offsetY) + ' scale(' + zoom + ')'
      // The car waits at each floor until the courier is inside.

      const liftY =
        index < workIndex
          ? 0
          : index > workIndex
            ? layout.platform - layout.deck
            : cy - layout.deck
      world.style.setProperty('--lift-y', liftY + 'px')
      const departure = positions[workIndex + 1].anchor[0]
      const ride = clamp((cx - departure) / layout.rideLength)
      const arrival =
        index === workIndex
          ? (1 - ease(clamp((progress - 0.25) / 0.66))) * width
          : index < workIndex
            ? width
            : 0
      train.style.transform = translate(ride * layout.rideLength + arrival, 0)
      train.style.setProperty('--open', door)
      train.style.setProperty('--inside', ease(clamp((boarding - 0.65) / 0.35)))
      traveler.style.opacity = 1 - ease(clamp((boarding - 0.65) / 0.35))
      traveler.inert = boarding > 0.5
      traveler.style.pointerEvents = traveler.inert ? 'none' : 'auto'
      main.style.setProperty(
        '--ride',
        ease(clamp(Math.min(ride, 1 - ride) * 4)),
      )
      traveler.style.setProperty('--boarding', boarding)
      const level = clamp((index + t - 1.35) / 5.65)
      main.style.setProperty('--dusk', Math.sin(level * Math.PI))
      main.style.setProperty('--pan', -x * 0.055 + 'px')
      skyline.style.transform =
        translate(-x * 0.16, -y * 0.032) + ' scale(' + (1 + wave * 0.035) + ')'
      main.style.setProperty('--night', level)
      main.style.setProperty('--drift', -x * 0.105 + 'px')
      main.style.setProperty('--horizon', -y * 0.105 + 'px')
      leaves.style.transform = translate(
        Math.sin((x / width) * 3.1) * width * 0.115,
        level * 35,
      )
      leaves.style.opacity = String(mix(a.foliage, b.foliage, t))
      skills.style.setProperty(
        '--heading',
        a.id === 'intro' ? ease(clamp((progress - 0.67) / 0.24)) : 1,
      )
      const footY = ground + offsetY - boarding * (trainHeight * 0.3 + 7) * zoom
      traveler.style.width = size + 'px'
      main.style.setProperty('--tilt', index === 0 ? t * 3 + 'deg' : '3deg')
      traveler.style.transform =
        translate(
          cx * zoom + offsetX + boarding * trainHeight * 0.2 * zoom,
          footY,
        ) + ' translate(-50%,-100%)'
      main.classList.toggle(
        'arrived',
        stops[current].id === 'contact' &&
          (a.id === 'contact' || progress > 0.98),
      )
    }
    function requestPaint() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    function measure() {
      markers.forEach((marker, i) => {
        const target = motion.matches ? scenes[i] : marker
        const other = motion.matches ? marker : scenes[i]
        other.removeAttribute('id')
        target.id = stops[i].id
        scenes[i].inert = false
      })
      previous = -1
      cancelAnimationFrame(frame)
      if (motion.matches) {
        traveler.style.pointerEvents = 'none'
        paint(performance.now())
        return
      }
      width = main.clientWidth
      height = main.clientHeight
      world.style.transform = 'none'
      train.style.transform = 'none'
      const trainRect = train.getBoundingClientRect()
      trainHeight = trainRect.height
      positions = scenes.map((scene, i) => {
        const box = scene.getBoundingClientRect()
        const target = scene.querySelector('.landing').getBoundingClientRect()
        const extra = Math.max(0, Math.ceil(box.height - height))
        const travel = Math.round(height * stops[i].travel)
        const view = {
          id: stops[i].id,
          originalTravel: travel,
          extra,
          travel,
          height: box.height,
          size: target.width,
          center: target.left - box.left + target.width / 2,
          feet:
            (scene === skills
              ? scene.querySelector('.workshop').getBoundingClientRect().top
              : target.bottom) - box.top,
          trainEnd: trainRect.right - box.left,
          trainHeight,
          foliage: stops[i].foliage,
        }
        return view
      })
      layout = planCity(positions, width, height)
      setCity(layout)
      let start = 0
      positions.forEach((p, i) => {
        p.start = start
        start += p.extra + p.travel
        markers[i].style.height =
          p.extra + (i === positions.length - 1 ? height : p.travel) + 'px'
        scenes[i].style.left = p.x + 'px'
        scenes[i].style.top = p.y + 'px'
      })
      scroll = window.scrollY
      paint(performance.now())
    }
    const resize = new ResizeObserver(measure)
    resize.observe(main)
    resize.observe(train)
    scenes.forEach((s) => resize.observe(s))
    measure()
    const marker = markers.find((m) => '#' + m.id === location.hash)
    if (marker && !motion.matches) {
      window.scrollTo({ top: marker.offsetTop, behavior: 'instant' })
      scroll = window.scrollY
      requestPaint()
    }
    window.addEventListener('scroll', requestPaint, { passive: true })
    motion.addEventListener('change', measure)
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestPaint)
      motion.removeEventListener('change', measure)
    }
  }, [])
  return { active, city }
}
