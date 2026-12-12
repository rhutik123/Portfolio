import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './style.css'
import { mountChapters } from './chapters.js'

import { installCable, traceCable } from './cable.js'
import './refinement.css'
import './skills.css'

mountChapters()
const root = document.documentElement
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = document.querySelector('#motion')
const hero = document.querySelector('.hero')
const routeScene = document.querySelector('.atlas')
const mapFrame = document.querySelector('.atlas-frame')
const wideScene = matchMedia('(min-height: 640px)')
const visible = new Set()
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
    if(el===hero) hero.style.setProperty('--travel',paused?0:Math.min(1,Math.max(0,-box.top/box.height)))
    if(el===routeScene && !paused){
      const map=mapFrame.querySelector('.map-art').getBoundingClientRect()
      const progress=wideScene.matches && box.height>mapFrame.offsetHeight+2
        ? -box.top/Math.max(1,box.height-mapFrame.offsetHeight)
        : (innerHeight*.52-map.top)/map.height
      const step=Math.min(4,Math.max(0,progress*4))
      el.dispatchEvent(new CustomEvent('routeprogress',{detail:step}))
    }
    traceCable(el,box,paused)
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

installCable(requestDraw)
routeScene.addEventListener('signal',requestDraw)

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