import { github, route } from './content.js'
import { cloud, seatedWorkbench } from './drawings.js'
import { printerMarkup } from './printer.js'
import { installNotebook } from './notebook.js'

const assets = '/assets/'
const img = (file, cls='', alt='') => `<img class="${cls}" src="${assets}${file}.webp" alt="${alt}" loading="lazy" draggable="false">`
const q = s => document.querySelector(s)
const rider = cls => img('character/technician','rider '+cls)
const pager = (id,label) => `<div class="pager" role="group" aria-label="${label}"><button id="${id}-prev" aria-label="Previous ${label}">←</button><output id="${id}-count"></output><button id="${id}-next" aria-label="Next ${label}">→</button></div>`
const routePoints = [[13,55],[34,47],[57,24],[89,36],[16,72]]
const stagePaths = ['M130 275 C140 330 240 265 340 235','M340 235 C430 242 450 120 570 120','M570 120 C688 92 785 216 890 180','M890 180 C955 305 710 400 561 432 S288 468 160 360']
const routeWire = stagePaths.map(d=>`<path d="${d}"/>`).join('')
function sceneMarkup() {
 return `<section id="about" class="spread journal">

 <div class="journal-title"><span class="rubric">02 / Notebook</span><h2>Developer’s<br>notebook.</h2></div>
 <div class="journal-book"><div class="book-left"><div class="leaf-diagram"><svg class="diagram-lines" aria-hidden="true" viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width=".85"><path d="M8 68V26H49M192 120v54h-40M128 45l16-18h47M72 146l-23 28H9"/><circle cx="128" cy="45" r="3"/><circle cx="72" cy="146" r="3"/><circle cx="100" cy="100" r="78" stroke-dasharray="1 4"/></g></svg>${img('notebook/splitter')}</div><span class="hand">Follow the input ↗</span></div>
 <div class="book-right"><small class="folio">RHUTIK’S FIELD NOTES</small><article id="note-content" aria-live="polite"></article>${pager('note','notebook page')}</div></div>
 ${rider('journal-rider')}
 </section>
 <section id="toolkit" class="spread hangar">
   <div class="collection">
     <span class="rubric">03 / Skills</span><h2>Technology <em>stack.</em></h2>
     <div id="skills-list" aria-live="polite"></div>
   </div>
 </section>
 <section id="work" class="spread archive">
   <div class="collection">
     <span class="rubric">04 / Selected work</span><h2>Project <em>archive.</em></h2>
     <div id="project-list" aria-live="polite"></div>
   </div>
 </section>
 <section id="interface" class="spread atlas"><div class="atlas-frame"><div class="atlas-title"><span class="rubric">05 / Request path</span><h2>Follow the <em>request.</em></h2></div>
 <div class="map-art"><img class="map-base" src="/assets/request/map.webp" loading="lazy" alt="A CRT on a cliff, a cable bridge, a service building and a circular archive share a mountain valley.">
 <svg viewBox="0 0 1000 500" preserveAspectRatio="none" class="map-lines" aria-hidden="true"><g>${routeWire}</g></svg>
 ${route.map(([name],i)=>`<button class="map-pin" aria-controls="stage-desc" style="left:${routePoints[i][0]}%;top:${routePoints[i][1]}%" data-stop="${i}" aria-label="Trace ${name}"><b>${i+1}</b><span>${name}</span></button>`).join('')}
 ${rider('map-rider')}</div>
 <div class="atlas-legend">
   <div class="stage-label"><small id="stage-counter"></small><strong id="stage-name"></strong></div>
   <div><b id="stage-tech"></b><p id="stage-desc"></p></div>
   <button id="advance" class="ink-button"></button>
   <span class="sr-only" id="stage-announcement" aria-live="polite"></span>
 </div></div></section>
 ${printerMarkup()}
 <section id="contact" class="spread observatory"><div class="stars"></div><div class="moon"></div><div class="constellation" aria-hidden="true"><svg viewBox="0 0 200 86"><path d="M4 62L58 31 85 51 145 7 194 34"/><circle cx="4" cy="62" r="3"/><circle cx="58" cy="31" r="2"/><circle cx="85" cy="51" r="3"/><circle cx="145" cy="7" r="4"/><circle cx="194" cy="34" r="2"/></svg></div><div class="night-ridge"></div><span class="rubric">07 / Contact</span><h2>Let’s build<br><em>something.</em></h2><a class="ink-button" href="${github}">GitHub · @rhutik123 ↗</a>${img('contact/closing','dish','The developer sits on the rim of a satellite dish under the moon.')}<footer><span>RHUTIK BHOIR</span><a href="#home">Back to the workstation ↑</a></footer></section>
`
}

function bindRoute(cleanup) {
 let stage=0, position=0, frame
 const paths=[...document.querySelectorAll('.map-lines path')]
 const map=q('.map-art')
 const lengths=paths.map(path=>path.getTotalLength())
 function place(value) {
   position=value
   map.parentElement.dataset.location=value
   if (manual) atlas.dispatchEvent(new Event('signal'))
   const segment=Math.min(3,Math.floor(value))
   const path=paths[segment]
   const pt=path.getPointAtLength(lengths[segment]*(value-segment))
   map.style.setProperty('--rider-x',pt.x/10+'cqw')
   map.style.setProperty('--rider-y',pt.y/10+'cqw')
 }
 function set(index,animateSelection=true) {
   stage=index
   q('#stage-name').textContent=route[index][0]
   q('#stage-counter').textContent = 'Stop 0' + (index + 1) + ' / 05'
   q('#stage-desc').textContent=route[index][1]
   q('#stage-tech').textContent=route[index][2]
   if (animateSelection && document.documentElement.dataset.paused==='false') {
     const text=q('#stage-desc')
     text.getAnimations().forEach(animation=>animation.cancel())
     text.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],
       {duration:360,easing:'cubic-bezier(.22,.61,.36,1)'})
   }
   q('#advance').textContent=index===4?'Trace again ↺':'Follow request →'
   document.querySelectorAll('[data-stop]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
   cancelAnimationFrame(frame)
   if(!animateSelection)return
   const start=performance.now(),from=position
   function animate(now) {
     const t=document.documentElement.dataset.paused==='true'?1:Math.min(1,(now-start)/780)
     place(from+(index-from)*t*t*(3-2*t))
     if(t<1) frame=requestAnimationFrame(animate)
   }
   animate(start)
 }
 let manual=false
 function choose(i){
   manual=true
   set(i)
   q('#stage-announcement').textContent=route[i][0]+'. '+route[i][1]
   // A wide valley can fill the viewport. Only direct selection should scroll it.
   const legend = q('.atlas-legend')
   if (legend.getBoundingClientRect().bottom > innerHeight) {
     legend.scrollIntoView({block:'nearest'})
   }
 }
 document.querySelectorAll('[data-stop]').forEach((b,i)=>b.onclick=()=>choose(i))
 q('#advance').onclick=()=>choose((stage+1)%5)
 const onProgress = event=>{
   if(manual || position===event.detail)return
   const nearest=Math.round(event.detail)
   if(nearest!==stage)set(nearest,false)
   cancelAnimationFrame(frame)
   place(event.detail)
 }
 const atlas = map.closest('.atlas')
 atlas.addEventListener('routeprogress', onProgress)
 cleanup.push(() => atlas.removeEventListener('routeprogress', onProgress))
 const visibility = new IntersectionObserver(entries=>{
   if(!entries[0].isIntersecting)manual=false
 })
 visibility.observe(atlas)
 const stop=()=>{cancelAnimationFrame(frame);place(stage);q('#stage-desc').getAnimations().forEach(a=>a.cancel())}
 document.addEventListener('motionpause',stop)
 cleanup.push(() => {visibility.disconnect();stop();document.removeEventListener('motionpause',stop)})
 set(0,false)
 place(0)
}

export function mountChapters() {
 q('.bench').outerHTML=seatedWorkbench()
 q('.hero-inner').insertAdjacentHTML('afterbegin','<div class="hero-land"></div>')
 q('.scene').insertAdjacentHTML('afterbegin',`<div class="sky-cloud">${cloud()}</div><img class="hero-lead" src="/assets/notebook/splitter.webp" alt="" aria-hidden="true">`)
 q('#chapters').innerHTML=sceneMarkup()
 const cleanup = []
 installNotebook(cleanup)
 bindRoute(cleanup)
 return () => cleanup.forEach(dispose => dispose())
}
