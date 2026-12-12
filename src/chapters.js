import { github, notes, route, processSteps } from './content.js'
import { cloud, seatedWorkbench } from './drawings.js'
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
 <div class="journal-book"><div class="book-left"><div class="leaf-diagram">${img('notebook/splitter')}</div><span class="hand">Follow the input ↗</span></div>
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
 <section id="interface" class="spread atlas"><div class="atlas-frame"><div class="atlas-title"><span class="rubric">05 / Opening an order</span><h2>Follow the <em>request.</em></h2></div>
 <div class="map-art"><img class="map-base" src="/assets/request/map.webp" loading="lazy" alt="A CRT on a cliff, a cable bridge, a service building and a circular archive share a mountain valley.">
 <svg viewBox="0 0 1000 500" preserveAspectRatio="none" class="map-lines" aria-hidden="true"><g>${routeWire}</g><circle id="packet" r="9" fill="#ff9c6f" stroke="#22291e" stroke-width="4"/></svg>
 ${route.map(([name],i)=>`<button class="map-pin" style="left:${routePoints[i][0]}%;top:${routePoints[i][1]}%" data-stop="${i}" aria-label="Trace ${name}"><b>${i+1}</b><span>${name}</span></button>`).join('')}
 ${rider('map-rider')}</div>
 <div class="atlas-legend"><strong id="stage-name"></strong><div aria-live="polite"><b id="stage-tech"></b><p id="stage-desc"></p></div><button id="advance" class="ink-button"></button></div></div></section>
 <section id="approach" class="spread process"><div class="paper-strip"><div class="strip-heading"><span class="rubric">06 / Process</span><h2>How I build.</h2></div><div class="process-print"><div id="step-content" aria-live="polite"></div>${pager('step','build step')}</div></div>${img('printer/reader','process-reader')}</section>
 <section id="contact" class="spread observatory"><div class="stars"></div><div class="moon"></div><div class="night-ridge"></div><span class="rubric">07 / Contact</span><h2>Let’s build<br><em>something.</em></h2><a class="ink-button" href="${github}">GitHub · @rhutik123 ↗</a>${img('contact/closing','dish','The developer sits on the rim of a satellite dish under the moon.')}<footer><span>RHUTIK BHOIR</span><a href="#home">Back to the workstation ↑</a></footer></section>
`
}

function bindPager(id, items, render) {
 let index=0
 function set(next) {
   index=(next+items.length)%items.length
   render(items[index],index,next)
   q('#'+id+'-count').textContent=`${String(index+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`
 }
 q('#'+id+'-prev').onclick=()=>set(index-1)
 q('#'+id+'-next').onclick=()=>set(index+1)
 set(0)
 return set
}

function bindRoute(cleanup) {
 let stage=0, position=0, frame
 const paths=[...document.querySelectorAll('.map-lines path')]
 const packet=q('#packet'), map=q('.map-art')
 function place(value) {
   position=value
   map.parentElement.dataset.location=value
   map.closest('.atlas').dispatchEvent(new Event('signal'))
   const segment=Math.min(3,Math.floor(value))
   const path=paths[segment]
   const pt=path.getPointAtLength(path.getTotalLength()*(value-segment))
   packet.setAttribute('cx',pt.x); packet.setAttribute('cy',pt.y)
   map.style.setProperty('--rider-x',pt.x/10+'%')
   map.style.setProperty('--rider-y',pt.y/5+'%')
 }
 function set(index,animateSelection=true) {
   stage=index
   q('#stage-name').textContent=route[index][0]
   map.dataset.active=index
   q('#stage-desc').textContent=route[index][1]
   q('#stage-tech').textContent=route[index][2]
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
 function choose(i){manual=true;set(i)}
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
 visibility.observe(map.closest('.atlas'))
 cleanup.push(() => {visibility.disconnect();cancelAnimationFrame(frame)})
 set(0)
}

export function mountChapters() {
 q('.bench').outerHTML=seatedWorkbench()
 q('.hero').insertAdjacentHTML('afterbegin',`<div class="hero-land"></div><div class="sky-cloud">${cloud()}</div><img class="hero-lead" src="/assets/notebook/splitter.webp" alt="" aria-hidden="true">`)
 q('#chapters').innerHTML=sceneMarkup()
 const cleanup = []
 let previous = 0
 let turn
 bindPager('note', notes, ([topic,title,body,annotation,art], index, next) => {
   const page = q('.book-right')
   if (previous !== index && document.documentElement.dataset.paused !== 'true') {
     turn?.cancel()
     const backwards = next < previous
     turn = page.animate([
       {transform: 'perspective(1100px) rotateY(' + (backwards ? 62 : -78) + 'deg)', filter: 'brightness(.78)'},
       {transform: 'perspective(1100px) rotateY(0)', filter: 'brightness(1)'}
     ], {duration: parseFloat(getComputedStyle(page).getPropertyValue('--turn')), easing: 'ease-out'})
   }
   previous = index
   q('#note-content').innerHTML = `<small>${topic}</small><h3>${title}</h3><p>${body}</p>`
   q('.leaf-diagram').innerHTML = img('notebook/' + art)
   q('.hand').textContent = annotation + ' ↗'
 })
 cleanup.push(() => turn?.cancel())
 bindPager('step',processSteps,([name,desc],i)=>{
  q('#step-content').innerHTML=`<div class="stamp">Pass 0${i+1}</div><h3>${name}</h3><p>${desc}</p><div class="feed-track" aria-hidden="true">${processSteps.map((_,n)=>`<i class="${n<=i?'printed':''}"></i>`).join('')}</div>`
  q('.process').style.setProperty('--feed',i)
 })
 bindRoute(cleanup)
 return () => cleanup.forEach(dispose => dispose())
}
