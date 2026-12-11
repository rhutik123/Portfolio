import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'

const root = document.documentElement
const theme = document.querySelector('#theme')
function setTheme(light) {
  root.dataset.theme = light ? 'light' : 'dark'
  theme.textContent = light ? '☾' : '☼'
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme')
}
setTheme(localStorage.getItem('rb-theme') === 'light')
theme.onclick = () => {
  setTheme(root.dataset.theme !== 'light')
  localStorage.setItem('rb-theme', root.dataset.theme)
}
const hero = document.querySelector('.hero')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = document.querySelector('#motion')
function updateMotion() {
  const paused = reduced.matches || localStorage.getItem('rb-pause') === 'true'
  root.dataset.paused = String(paused)
  motion.setAttribute('aria-pressed', String(paused))
  motion.disabled = reduced.matches
  document.querySelector('#motion-label').textContent = reduced.matches ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion'
  draw()
}
motion.onclick = () => {
  localStorage.setItem('rb-pause', String(root.dataset.paused !== 'true'))
  updateMotion()
}
let queued = false
function draw() {
  const progress = Math.min(scrollY / hero.offsetHeight, 1)
  const paused = root.dataset.paused === 'true'
  root.style.setProperty('--travel', paused ? 0 : progress)
  const about = document.querySelector('#about')
  if (about) {
    const position = about.getBoundingClientRect()
    if (position.top < innerHeight && position.bottom > 0) {
      about.style.setProperty('--pass', paused ? .5 : (innerHeight-position.top)/(innerHeight+position.height))
    }
  }
  queued = false
}
function onScroll() {
  if (!queued) { queued = true; requestAnimationFrame(draw) }
}
addEventListener('scroll', onScroll, {passive:true})
reduced.addEventListener('change',updateMotion)
updateMotion()


import { mountChapters } from './chapters.js'
mountChapters()
