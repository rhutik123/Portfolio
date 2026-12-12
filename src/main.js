import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './tokens.css'
import './style.css'
import './chapters.css'
import './collections.css'
import { mountChapters } from './chapters.js'
import { installCable, traceCable } from './cable.js'
import { mountCollections, mountDetail } from './collections.js'

if (location.pathname.startsWith('/projects/')) {
  mountDetail(location.pathname.slice(10).replace(/\/$/, ''))
} else {
  startHome()
}

function startHome() {
  const controller = new AbortController()
  const { signal } = controller
  const disposeScenes = mountChapters()
  const menu = document.querySelector('#menu')
  const nav = document.querySelector('nav')
  const links = [...nav.querySelectorAll('a')]
  const sections = [...document.querySelectorAll('main section')]
  let current, preference = false
  try { preference = localStorage.getItem('rb-pause') === 'true' } catch { /* Session only */ }
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.textContent = open ? 'Close ×' : 'Menu'
  }
  menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggle(false)
      menu.focus()
    }
  }, {signal})
  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, event => {
      if (event.target !== menu && (type === 'click' || !nav.contains(event.target))) toggle(false)
    }, {signal})
  }
  mountCollections().then(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
    requestDraw()
  })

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
    let active = 'home'
    const boxes = sections.map(el => [el,el.getBoundingClientRect()])
    for (const [el,box] of boxes) {
      if (box.top <= innerHeight * .35) active = el.id
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = 'contact'
    if (active !== current) {
      current = active
      for (const a of links) {
        if (a.hash === '#' + active) a.setAttribute('aria-current','location')
        else a.removeAttribute('aria-current')
      }
    }
    for (const [el, box] of boxes) {
      if (!visible.has(el)) continue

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
  sections.forEach(el=>observer.observe(el))
  addEventListener('scroll',requestDraw,{passive:true,signal})
  addEventListener('resize',requestDraw,{passive:true,signal})

  const removeCable = installCable(requestDraw)
  routeScene.addEventListener('signal',requestDraw,{signal})

  function updateMotion() {
    const paused=reduced.matches || preference
    root.dataset.paused=String(paused)
    motion.setAttribute('aria-pressed',String(paused))
    motion.disabled=reduced.matches
    document.querySelector('#motion-label').textContent=reduced.matches?'Reduced motion':paused?'Resume motion':'Pause motion'
    requestDraw()
  }
  motion.onclick=()=>{
    preference = !preference
    try { localStorage.setItem('rb-pause',String(preference)) } catch { /* Session only */ }
    updateMotion()
  }
  reduced.addEventListener('change',updateMotion,{signal})
  updateMotion()
  if (import.meta.hot) import.meta.hot.dispose(() => {
    controller.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
    removeCable()
    disposeScenes()
  })
}
