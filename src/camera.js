import { bindCourier, bindIdleGestures } from './Courier'
import { advanceCamera, blendRun, filterScroll, jumpTarget, planStride } from './stride'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'

// Each stop owns the scroll budget for its outgoing journey.
export const stops = [
  ['hero', 'Home', 1.32, 0.8],
  ['intro', 'About', 1.38, 0.55],
  ['skills', 'Skills', 2.35],
  ['lab', 'API Demo', 1.45],
  ['work', 'Work', 1.9],
  ['experience', 'Experience', 2.85],
  ['education', 'Education', 3.45],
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
  const gap = Math.max(165, h * 0.2)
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
  const bridgeSpan = 5.2
  const exit = station.x + w * bridgeSpan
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
    rise: Math.max(intro.size, skills.size) * 1.85,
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
    bridgeSpan,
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
    1,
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
  // Land on the near edge, below the palm, before walking past the seat.
  const touchdown = hero.center + hero.size * 1.24
  route(hero, intro, [[touchdown, roof]], { 0: 'jump' })
  city.touchdown = touchdown
  city.roof = roof
  const jumpLength = Math.hypot(touchdown - hero.center, roof - hero.feet)
  const landing = jumpLength / (jumpLength + intro.anchor[0] - touchdown)
  // Inverse of smoothstep gives the scroll position at the landing.
  const landingProgress = 0.5 - Math.sin(Math.asin(1 - 2 * landing) / 3)
  hero.jumpStart = hero.extra + hero.travel * 0.1
  hero.jumpEnd = hero.jumpStart + hero.travel * 0.9 * landingProgress
  walkingPace(hero, landingProgress)
  walkingPace(intro)
  walkingPace(skills, 0, 2.65)
  walkingPace(work, 0, 1.65)
  walkingPace(lab)
  walkingPace(station, 0, 1)
  walkingPace(education, 0.71, 2.15)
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
  contact.path = (_, settle, direction) => education.path(1, settle, direction)
  return city
}

// Keep dust in world coordinates so a puff stays where the boot landed.
function dustPuff(world, x, y, size, side, landing) {
  const puff = document.createElement('i')
  puff.dataset.dust = landing ? 'landing' : 'run'
  puff.setAttribute('aria-hidden', 'true')
  const radius = Math.min(6, Math.max(2.5, size * 0.043))
  puff.style.cssText = `left:${x}px;top:${y}px;font-size:${radius}px`
  world.appendChild(puff)
  const animation = puff.animate([
    { opacity: 0, transform: 'translate(-50%, -80%) scale(0.4)' },
    { opacity: landing ? 0.4 : 0.28, offset: 0.18 },
    { opacity: 0, transform: `translate(calc(-50% + ${side * 3}em), -2.8em) scale(1.35)` },
  ], { duration: landing ? 340 : 255, easing: 'ease-out' })
  animation.onfinish = animation.oncancel = () => puff.remove()
}

export function useCamera() {
  const [active, setActive] = useState(0)
  const [city, setCity] = useState(null)
  const navigateRef = useRef(null)
  const goTo = useCallback((id) => {
    navigateRef.current?.(id)
  }, [])
  useLayoutEffect(() => {
    const workIndex = stops.findIndex((s) => s.id === 'work')
    const main = document.querySelector('main')
    const world = main.querySelector('.world')
    const skills = main.querySelector('.skills')
    const scenes = [...world.querySelectorAll('section')]
    const markers = stops.map((s) => document.getElementById(s.id))
    const traveler = main.querySelector('.traveler')
    const poseCourier = bindCourier(traveler)
    const idle = bindIdleGestures(traveler)
    let settle = 1, onRoof = false
    let direction = 1, run = 0
    const cadence = {}
    let lastContact, lastPuff = -Infinity, airborne = false
    let lastMovement = -Infinity
    let restingSpot
    function tapLanding() {
      if (!restingSpot || motion.matches) return
      const { x, y, size } = restingSpot
      for (const side of [-1, 1]) dustPuff(world, x, y, size, side, true)
    }
    traveler.addEventListener('courier-land', tapLanding)
    const train = main.querySelector('.station .train')
    const reader = main.querySelector('.rack-reader')
    const cat = main.querySelector('.terrace-cat')
    const projector = main.querySelector('.projector')
    const leaves = main.querySelector('.leaves')
    let pulley, sling, lastCable

    const sky = main.querySelector('.atmosphere')
    const progressBar = main.querySelector('.progress-track')
    const palm = main.querySelector('.palm')
    const contact = main.querySelector('.contact')
    let liftCar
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
      filtered = scroll,
      lastTime = 0

    // Distance in courier widths keeps the gestures tied to the props in
    // either scroll direction, even when the camera is zooming.
    function reactToCity(x, size, pose) {
      const proximity = (center, radius) =>
        ease(clamp(1 - Math.abs(x - center) / (size * radius)))
      const tap = layout.readerX - pose.facing * size * 0.51
      pose.reach = proximity(tap, 0.95)
      pose.look =
        11 * proximity(layout.catX - pose.facing * size * 0.85, 1.25) -
        9 * proximity(layout.projectorX - pose.facing * size * 1.8, 1.55) +
        5 * pose.reach
      const signal =
        ease(clamp(((x - tap) * pose.facing + 0.08 * size) / (0.16 * size))) *
        ease(clamp(((tap - x) * pose.facing + size * 2.4) / size))
      if (signal !== layout.signal) {
        reader.style.setProperty('--signal', signal)
        layout.signal = signal
      }
    }

    function paint(now) {
      frame = 0
      if (motion.matches) {
        idle.update(false)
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
      const { jumpStart, jumpEnd } = positions[0]
      const jump = jumpTarget(Math.max(0, window.scrollY), jumpStart, jumpEnd, onRoof)
      onRoof = jump.onRoof
      const target = jump.target
      // A new scroll after a pause should start with one frame of motion.
      const delta = now - lastTime
      const elapsed = Math.max(0, Math.min(settle === 1 && delta > 100 ? 16 : delta, 50))
      lastTime = now
      const moving = scroll !== target
      const lastScroll = scroll
      filtered = filterScroll(filtered, scroll, target, elapsed, jumpStart, jumpEnd)
      scroll = advanceCamera(scroll, filtered, elapsed, jumpStart, jumpEnd)
      // Turn when the camera actually reverses, not on stray wheel ticks.
      if (Math.abs(target - lastScroll) > 2 && scroll !== lastScroll)
        direction = Math.sign(scroll - lastScroll)
      if (moving) lastMovement = now
      // Don't repeatedly plant and lift a boot between small wheel events.
      if (moving) settle = clamp(settle - elapsed / 85)
      else if (now - lastMovement > 65) settle = clamp(settle + elapsed / 200)
      run = blendRun(run, scroll - lastScroll, elapsed, height)
      if (settle === 1) run = 0
      if (scroll !== target || filtered !== target || settle < 1) requestPaint()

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
      progressBar.style.setProperty('--journey', (index + t) / (stops.length - 1))
      const zoom =
        1 -
        wave * wave * (leaving || arriving ? 0.035 : width < 700 ? 0.1 : 0.15)
      const { x: cx, y: cy, size: worldSize, pose } = a.path(t, ease(settle), direction, run, cadence, elapsed)
      // The pulley and the passenger use the same quadratic sag as the cable.
      const span = layout.cableEnd - layout.cableStart
      const cable = clamp((cx - layout.cableStart) / span)
      const sag = 144 * cable * (1 - cable)
      const grip = ease(clamp(Math.min(cable, 1 - cable) * 10))
      const lift = grip * worldSize * 0.32
      if (!pulley?.isConnected) {
        pulley = world.querySelector('.pulley')
        sling = pulley?.querySelector('.sling')
      }
      if (pulley && lastCable !== cable) {
        lastCable = cable
        pulley.setAttribute(
          'transform',
          `translate(${cable * span} ${sag - layout.rise})`,
        )
        // Route the straps outside the visor, with grips at the wrists.
        const unit = worldSize / 100
        const hand = mix(35, layout.rise - lift - unit * 84, grip)
        const half = mix(15, unit * 56, grip)
        const bar = mix(21, layout.rise - lift - unit * 152, grip)
        sling.setAttribute(
          'd',
          `M0 10 L${-half} ${bar} V${hand} h${half * 0.42}
          M0 10 L${half} ${bar} V${hand} h${-half * 0.42}`,
        )
      }
      if (grip) {
        pose.grip = grip
        pose.feet.forEach((foot, i) => {
          foot.x -= pose.facing * grip * (13 + 7 * Math.cos(cable * Math.PI * 2))
          foot.y = -grip * (i ? 9 : 3)
          foot.angle = grip * (i ? 28 : 14)
        })
      }
      if (boarding > 0 && boarding < 1) {
        const step = Math.sin(Math.PI * boarding) * (1 - ease(settle))
        pose.feet[1].y = -step * 16
        pose.feet[1].x += pose.facing * step * 14
        pose.bounce = step
      }
      reactToCity(cx, worldSize, pose)
      idle.update(settle === 1 && !moving && !grip && !boarding && !pose.air && !pose.bend && !pose.reach)
      poseCourier(pose, elapsed)
      restingSpot = settle === 1 && !moving && !grip && !boarding && !pose.air && !pose.bend
        ? { x: cx, y: cy + (pose.supportY ?? 0) * worldSize / 100, size: worldSize }
        : null
      const landed = airborne && !pose.air && direction > 0 && index === 0
      if (landed) {
        for (const side of [-1, 1]) {
          dustPuff(world, layout.touchdown, layout.roof, worldSize, side, true)
        }
        lastPuff = now
      } else if (pose.contact && pose.contact !== lastContact && run > 0.55 &&
                 moving && !grip && !boarding && now - lastPuff > 145) {
        const heel = pose.contact.x - pose.facing * worldSize * 0.13
        dustPuff(world, heel, pose.contact.y, worldSize, -pose.facing, false)
        lastPuff = now
      }
      airborne = pose.air > 0
      if (pose.contact) lastContact = pose.contact
      // Smooth out the switchbacks for the camera only. Keep the feet on
      // the actual path, and frame both landmarks during each crossing.
      const { x: beforeX, y: beforeY } = a.path(t - 0.11, 0, 1, 0, null)
      const { x: afterX, y: afterY } = a.path(t + 0.07, 0, 1, 0, null)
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
      const tracking = mix(
        mix(a.y + reading, b.y, t),
        followY - desiredY,
        wave * 0.85,
      )
      // Hold the skyline while the courier leaves the hand.
      const y =
        index === 0
          ? mix(reading, tracking, ease(clamp((t - 0.6) / 0.4)))
          : tracking
      const offsetX = (width * (1 - zoom)) / 2 - x * zoom
      const ground =
        (cy + sag - lift) * zoom -
        pose.air * Math.min(height * 0.14, worldSize * 0.91)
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
      if (!liftCar?.isConnected) liftCar = world.querySelector('.lift-car')
      liftCar?.style.setProperty('--lift-y', liftY + 'px')
      const departure = positions[workIndex + 1].anchor[0]
      const ride = clamp((cx - departure) / layout.rideLength)
      const arrival =
        index === workIndex
          ? (1 - ease(clamp((progress - 0.25) / 0.66))) * width
          : index < workIndex
            ? width
            : 0
      const cruise = ease(clamp(Math.min(ride, 1 - ride) * 4))
      const trainScale =
        1 + cruise * Math.min(1.2, Math.max(0, 900 / width - 0.65))
      train.style.transform =
        translate(ride * layout.rideLength + arrival, 0) +
        ' scale(' +
        trainScale +
        ')'
      train.style.setProperty('--open', door)
      train.style.setProperty('--inside', ease(clamp((boarding - 0.65) / 0.35)))
      traveler.style.opacity = 1 - ease(clamp((boarding - 0.65) / 0.35))
      traveler.inert = boarding > 0.5 || grip > 0
      traveler.style.pointerEvents = traveler.inert ? 'none' : 'auto'
      sky.style.setProperty('--ride', cruise)
      train.style.setProperty('--ride', cruise)
      traveler.style.setProperty('--boarding', boarding)
      const level = clamp((index + t - 1.35) / 5.65)
      sky.style.setProperty('--sunset', Math.sin(level * Math.PI))
      sky.style.setProperty('--pan', -x * 0.055 + 'px')
      skyline.style.transform =
        translate(-x * 0.16, -y * 0.032) + ' scale(' + (1 + wave * 0.035) + ')'
      sky.style.setProperty('--level', level)
      contact.style.setProperty('--moon', clamp((level - 0.57) * 2.65))
      sky.style.setProperty('--drift', -x * 0.105 + 'px')
      sky.style.setProperty('--horizon', -y * 0.105 + 'px')
      leaves.style.transform = translate(
        Math.sin((x / width) * 3.1) * width * 0.115,
        level * 35,
      )
      leaves.style.opacity = String(mix(a.foliage, b.foliage, t))
      skills.style.setProperty(
        '--heading',
        a.id === 'intro' ? ease(clamp((t - 0.82) / 0.16)) : 1,
      )
      const footY = ground + offsetY - boarding * (trainHeight * 0.3 + 7) * zoom
      // Scale a fixed SVG viewport instead of resizing its layout every frame.
      palm.style.setProperty('--tilt', Math.min(1, (index + t) * 6) * 3 + 'deg')
      main.classList.toggle('holding', index === 0 && t === 0)
      traveler.style.transform =
        translate(
          cx * zoom + offsetX + boarding * trainHeight * 0.2 * zoom,
          footY,
        ) + ' scale(' + size / 100 + ') translate(-50%,-100%)'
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
      const old = positions.findLast((p) => p.start <= window.scrollY)
      const fraction =
        old && (window.scrollY - old.start) / (old.travel + old.extra)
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
        positions = []
        main.classList.remove('holding', 'arrived')
        skills.style.removeProperty('--heading')
        frame = 0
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
          sceneLeft: box.left,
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
      lastCable = undefined
      layout = planCity(positions, width, height)
      const [, intro, , lab, cinema] = positions
      const propCenter = (element, view) => {
        const rect = element.getBoundingClientRect()
        return view.x + rect.left + rect.width / 2 - view.sceneLeft
      }
      layout.readerX = propCenter(reader, lab)
      layout.catX = propCenter(cat, intro)
      layout.projectorX = propCenter(projector, cinema)
      reader.style.height = lab.size + 'px'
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
      if (old) {
        const updated = positions.find((p) => p.id === old.id)
        window.scrollTo({
          top: updated.start + fraction * (updated.travel + updated.extra),
          behavior: 'instant',
        })
      }
      filtered = scroll = window.scrollY
      paint(performance.now())
    }
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.classList.toggle('offstage', !entry.isIntersecting)
      },
      { rootMargin: '20%' },
    )
    scenes.forEach((scene) => visibility.observe(scene))
    const resize = new ResizeObserver(measure)
    resize.observe(main)
    resize.observe(train)
    scenes.forEach((s) => resize.observe(s))
    measure()
    function navigateToStop(id, behavior = 'smooth') {
      const index = stops.findIndex((s) => s.id === id)
      if (index < 0) return
      if (motion.matches) {
        scenes[index].scrollIntoView({ behavior: 'auto' })
      } else {
        const targetTop = positions[index]?.start ?? markers[index].offsetTop
        window.scrollTo({ top: targetTop, behavior })
        requestPaint()
      }
      if (location.hash !== '#' + id) {
        history.pushState(null, '', '#' + id)
      }
    }
    navigateRef.current = navigateToStop
    function onHashChange() {
      const id = location.hash.slice(1)
      const index = stops.findIndex((s) => s.id === id)
      if (index < 0) return
      if (motion.matches) {
        scenes[index].scrollIntoView({ behavior: 'auto' })
      } else {
        const targetTop = positions[index]?.start ?? markers[index].offsetTop
        window.scrollTo({ top: targetTop, behavior: 'smooth' })
        requestPaint()
      }
    }
    const marker = markers.find((m) => '#' + m.id === location.hash)
    if (marker && !motion.matches) {
      window.scrollTo({ top: marker.offsetTop, behavior: 'instant' })
      filtered = scroll = window.scrollY
      requestPaint()
    }
    window.addEventListener('scroll', requestPaint, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    motion.addEventListener('change', measure)
    return () => {
      idle.dispose()
      traveler.removeEventListener('courier-land', tapLanding)
      world.querySelectorAll('[data-dust]').forEach(puff => puff.remove())
      navigateRef.current = null
      visibility.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestPaint)
      window.removeEventListener('hashchange', onHashChange)
      motion.removeEventListener('change', measure)
    }
  }, [])
  return { active, city, goTo }
}
