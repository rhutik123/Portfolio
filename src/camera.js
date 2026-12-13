import { useLayoutEffect, useState } from 'react'

export const stops = [
  { id: 'hero', label: 'Home', x: 0, y: 0 },
  { id: 'intro', label: 'About', x: 1, y: 0 },
  { id: 'skills', label: 'Skills', x: 2, y: 0.13 },
  { id: 'work', label: 'Work', x: 3, y: 0 },
  { id: 'experience', label: 'Experience', x: 3, y: 1 },
  { id: 'contact', label: 'Contact', x: 3, y: 2 },
]
const clamp = (n) => Math.max(0, Math.min(1, n))
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)
const translate = (x, y) => 'translate3d(' + x + 'px,' + y + 'px,0)'

export function useCamera() {
  const [active, setActive] = useState(0)
  useLayoutEffect(() => {
    const main = document.querySelector('main')
    const world = main.querySelector('.world')
    const scenes = [...world.querySelectorAll('section')]
    const markers = stops.map((s) => document.getElementById(s.id))
    const traveler = main.querySelector('.traveler')
    const leaves = main.querySelector('.leaves')
    const skyline = main.querySelector('.skyline')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let positions = [],
      width,
      height,
      frame,
      previous = -1

    function paint() {
      frame = 0
      if (motion.matches) {
        const visible = scenes.findLastIndex(
          (s) => s.getBoundingClientRect().top <= innerHeight * 0.4,
        )
        setActive(Math.max(0, visible))
        return
      }
      if (!positions.length) return
      const scroll = Math.max(0, window.scrollY)
      const index = Math.max(
        0,
        positions.findLastIndex((p) => p.start <= scroll + 0.1),
      )
      const a = positions[index],
        b = positions[index + 1] || a
      const reading = Math.min(a.extra, scroll - a.start)
      const progress = clamp(
        ((scroll - a.start - a.extra) / a.travel - 0.14) / 0.86,
      )
      const t = ease(progress)
      const x = mix(a.x, b.x, t)
      const y = mix(a.y + reading, b.y, t)
      const current = t < 0.5 ? index : index + 1
      if (previous !== current) {
        scenes.forEach((scene, i) => {
          scene.inert = i !== current
        })
        setActive(current)
        previous = current
      }
      world.style.transform = translate(-x, -y)
      const level = clamp(y / height / 2)
      skyline.style.backgroundPosition = -x * 0.24 + 'px bottom'
      main.style.setProperty('--night', level)
      main.style.setProperty('--drift', -x * 0.13 + 'px')
      leaves.style.transform = translate(
        Math.sin((x / width) * 3.1) * width * 0.14,
        level * 35,
      )
      const hop = Math.sin(Math.PI * t)
      const turn = index >= 3 ? Math.sin(2 * Math.PI * t) * width * 0.055 : 0
      const px = mix(a.palmX, b.palmX, t) - x + turn
      const py = mix(a.palmY, b.palmY, t) - y
      traveler.style.width = mix(a.size, b.size, t) + 'px'
      main.style.setProperty('--tilt', index === 0 ? t * 3 + 'deg' : '3deg')
      traveler.style.transform =
        translate(px, py - hop * Math.min(105, height * 0.12)) +
        ' translate(-50%,-100%) rotate(' +
        -hop * 14 +
        'deg)'
      main.classList.toggle(
        'arrived',
        index === 5 || (index === 4 && progress > 0.98),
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
      if (motion.matches) {
        paint()
        return
      }
      width = main.clientWidth
      height = main.clientHeight
      let start = 0,
        descent = 0
      positions = scenes.map((scene, i) => {
        const stop = stops[i]
        const x = stop.x * width,
          y = stop.y * height + descent
        scene.style.left = x + 'px'
        scene.style.top = y + 'px'
        const box = scene.getBoundingClientRect()
        const target = scene.querySelector('.landing').getBoundingClientRect()
        const extra = Math.max(0, Math.ceil(box.height - height))
        if (i >= 3) descent += extra
        const travel =
          i === scenes.length - 1 ? height : Math.round(height * 1.28)
        markers[i].style.height = extra + travel + 'px'
        const point = {
          start,
          extra,
          travel,
          x,
          y,
          size: target.width,
          palmX: x + target.left - box.left + target.width / 2,
          palmY: y + target.bottom - box.top,
        }
        start += extra + travel
        return point
      })
      paint()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(main)
    scenes.forEach((scene) => resize.observe(scene))
    measure()
    function restoreHash() {
      const marker = markers.find((m) => '#' + m.id === location.hash)
      if (marker && !motion.matches)
        window.scrollTo({ top: marker.offsetTop, behavior: 'instant' })
    }
    if (location.hash) restoreHash()
    window.addEventListener('scroll', requestPaint, { passive: true })
    motion.addEventListener('change', measure)
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestPaint)
      motion.removeEventListener('change', measure)
    }
  }, [])
  return active
}
