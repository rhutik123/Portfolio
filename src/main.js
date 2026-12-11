import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import { mountChapters } from './chapters.js'

mountChapters()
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
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = document.querySelector('#motion')
const hero = document.querySelector('.hero')
const routeScene = document.querySelector('.atlas')
const mapFrame = document.querySelector('.atlas-frame')
const wideScene = matchMedia('(min-width: 1000px) and (min-height: 640px)')
const visible = new Set()
const cablePaths = new Map()
const ns = 'http://www.w3.org/2000/svg'

// A copper connector follows the same cable from one spread to the next.
for (const svg of document.querySelectorAll('.world-wire')) {
  const path = svg.querySelector('.filament')
  const plug = document.createElementNS(ns,'g')
  plug.innerHTML = '<rect x="-11" y="-6" width="18" height="12" rx="3" fill="#ed9d6a" stroke="#263629" stroke-width="2"/><path d="M7 -3h9v6H7" fill="#d9dac1" stroke="#263629" stroke-width="2"/>'
  svg.append(plug)
  cablePaths.set(svg.parentElement,{path,plug,length:path.getTotalLength()})
}
let frame
function draw() {
  frame=0
  const paused=root.dataset.paused==='true'
  for (const el of visible) {
    const box=el.getBoundingClientRect()
    const progress=Math.max(0,Math.min(1,(innerHeight-box.top)/(innerHeight+box.height)))
    const relative=paused?0:progress-.5
    el.style.setProperty('--shift',(relative*(innerWidth<600?34:115)).toFixed(2)+'px')
    el.style.setProperty('--rise',(relative*-65).toFixed(2)+'px')
    if(el===hero) root.style.setProperty('--travel',paused?0:Math.min(1,Math.max(0,-box.top/box.height)))
    if(el===routeScene && wideScene.matches && !paused){
      const distance=box.height-mapFrame.offsetHeight
      const step=Math.min(4,Math.max(0,Math.floor(-box.top/Math.max(1,distance)*5)))
      el.dispatchEvent(new CustomEvent('routeprogress',{detail:step}))
    }
    const cable=cablePaths.get(el)
    if(cable) {
      const fraction=paused?.5:Math.max(0,Math.min(1,(innerHeight*.5-box.top)/box.height))
      const offset=cable.length*fraction
      const point=cable.path.getPointAtLength(offset)
      const next=cable.path.getPointAtLength(Math.min(offset+1,cable.length))
      const degrees=Math.atan2(next.y-point.y,next.x-point.x)*180/Math.PI
      cable.plug.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${degrees})`)
    }
  }
}
function requestDraw(){if(!frame) frame=requestAnimationFrame(draw)}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
    entry.target.classList.toggle('in-view',entry.isIntersecting)
    if(entry.isIntersecting)visible.add(entry.target)
    else visible.delete(entry.target)
  }
  requestDraw()
})
document.querySelectorAll('.hero,.spread').forEach(el=>observer.observe(el))
addEventListener('scroll',requestDraw,{passive:true})
addEventListener('resize',requestDraw,{passive:true})

function updateMotion() {
  const paused=reduced.matches || localStorage.getItem('rb-pause')==='true'
  root.dataset.paused=String(paused)
  motion.setAttribute('aria-pressed',String(paused))
  motion.disabled=reduced.matches
  document.querySelector('#motion-label').textContent=reduced.matches?'Reduced motion':paused?'Resume motion':'Pause motion'
  requestDraw()
}
motion.onclick=()=>{
  localStorage.setItem('rb-pause',String(root.dataset.paused!=='true'))
  updateMotion()
}
reduced.addEventListener('change',updateMotion)
updateMotion()
