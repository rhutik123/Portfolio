import { github, notes, toolkit, route, projects, processSteps } from './content.js'
import { cable, cloud, seatedWorkbench } from './drawings.js'
import './chapters.css'

const assets = '/assets/'
const propNames = ['reader','crt','server','disk','splitter','cargo','radio','chip','optic']
const toolMetaphors = ['Punch-tape reader','Browser display','Service tower','Magnetic archive','Branching lead','Container stack','Radio relay','Processor cartridge','Optical analyser']
const img = (file, cls='', alt='') => `<img class="${cls}" src="${assets}${file}.webp" alt="${alt}" loading="lazy" draggable="false">`
const q = s => document.querySelector(s)
const rider = cls => img('technician','rider '+cls)
const pager = (id,label) => `<div class="pager" aria-label="${label}"><button id="${id}-prev" aria-label="Previous ${label}">←</button><output id="${id}-count"></output><button id="${id}-next" aria-label="Next ${label}">→</button></div>`
const routePoints = [[13,55],[34,47],[57,24],[89,36],[16,72]]
const stagePaths = ['M130 275 C140 330 240 265 340 235','M340 235 C430 242 450 120 570 120','M570 120 C688 92 785 216 890 180','M890 180 C955 305 710 400 561 432 S288 468 160 360']
const routeWire = stagePaths.map(d=>`<path d="${d}"/>`).join('')
function sceneMarkup() {
 return `<section id="about" class="spread journal">
 ${cable('M500 0 C510 105 67 94 106 320 S691 390 500 600')}
 <div class="journal-title"><span class="rubric">About me</span><h2>The person<br>behind the code.</h2></div>
 <div class="journal-book"><div class="book-left"><div class="leaf-diagram">${img('splitter')}</div><span class="hand">Follow the input ↗</span></div>
 <div class="book-right"><small class="folio">RHUTIK’S FIELD NOTES</small><article id="note-content" aria-live="polite"></article>${pager('note','notebook page')}</div></div>
 ${rider('journal-rider')}<div class="loose-leaf" aria-hidden="true"><i></i><i></i><i></i></div>
 </section>
 <section id="toolkit" class="spread hangar"><div class="terrain" aria-hidden="true"></div>${cable('M500 0 C580 94 952 61 884 338 S396 440 500 600')}
 <div class="chapter-title"><span class="rubric">Technology toolkit</span><h2>The parts <em>bench.</em></h2></div>
 <div class="parts-stage"><div class="rail"></div>${img('repair','rider bench-rider')}
 <div class="turntable"><div class="turn-ring"></div>${toolkit.map(([name],i)=>`<button class="part" data-tool="${i}" aria-label="Inspect ${name}">${img(propNames[i])}<span>${name}</span></button>`).join('')}</div></div>
 <div class="parts-caption"><div class="caption-sheet" id="tool-content" aria-live="polite"></div><div class="parts-selector">${pager('tool','tool')}<label>Find a tool <select id="tool-select">${toolkit.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select></label></div></div>
 </section>
 <section id="interface" class="spread atlas"><div class="atlas-frame"><div class="atlas-title"><span class="rubric">Behind the interface</span><h2>Follow the <em>request.</em></h2></div>
 <div class="map-art"><img class="map-base" src="/assets/map.webp" loading="lazy" alt="A CRT on a cliff, a cable bridge, a service building and a circular archive share a mountain valley.">
 <svg viewBox="0 0 1000 500" preserveAspectRatio="none" class="map-lines" aria-hidden="true"><g>${routeWire}</g><circle id="packet" r="9" fill="#ff9c6f" stroke="#22291e" stroke-width="4"/></svg>
 ${route.map(([name],i)=>`<button class="map-pin" style="left:${routePoints[i][0]}%;top:${routePoints[i][1]}%" data-stop="${i}" aria-label="Trace ${name}"><b>${i+1}</b><span>${name}</span></button>`).join('')}
 ${rider('map-rider')}</div>
 <div class="atlas-legend"><strong id="stage-name"></strong><p id="stage-desc" aria-live="polite"></p><button id="advance" class="ink-button"></button></div></div></section>
 <section id="work" class="spread archive">${cable('M500 0 C410 120 880 130 832 320 S250 420 500 600')}
 <div class="chapter-title"><span class="rubric">Selected projects</span><h2>In the <em>archive.</em></h2></div>
 <div class="archive-floor"></div><div class="exhibits">${projects.map((p,i)=>`<button class="exhibit exhibit-${i}" data-case="${i}" aria-label="Open the ${p.name} case study"><span class="exhibit-type">${p.kind}</span><strong>${p.name}</strong>${img(i?'sign':'forge','exhibit-object')}<span class="ticket">Read case study ↗</span></button>`).join('')}</div>
 ${rider('archive-rider')}<small class="archive-credit">Concept illustrations of the projects</small></section>
 <section id="approach" class="spread process"><div class="paper-strip"><div class="strip-heading"><span class="rubric">How I build</span><h2>One pass<br> at a time.</h2></div><div class="process-print"><div id="step-content" aria-live="polite"></div>${pager('step','build step')}</div></div>${img('reader','process-reader')}${cable('M500 0 C414 120 810 210 861 331 S510 544 500 600')}</section>
 <section id="contact" class="spread observatory"><div class="stars"></div><div class="moon"></div>${cable('M500 0 C514 112 863 73 818 225 S709 400 739 448')}<div class="night-ridge"></div><span class="rubric">Contact</span><h2>Let’s build<br><em>something.</em></h2><a class="ink-button" href="${github}">Find me on GitHub ↗</a>${img('closing','dish','The developer sits on the rim of a satellite dish under the moon.')}<footer><span>RHUTIK BHOIR</span><a href="#home">Back to the workstation ↑</a></footer></section>
 <dialog id="case-dialog" aria-labelledby="case-name"><button class="case-close" aria-label="Close case study">Close ×</button><div id="case-body"></div></dialog>`
}

function bindPager(id, items, render) {
 let index=0
 function set(next) {
   index=(next+items.length)%items.length
   render(items[index],index)
   q('#'+id+'-count').textContent=`${String(index+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`
 }
 q('#'+id+'-prev').onclick=()=>set(index-1)
 q('#'+id+'-next').onclick=()=>set(index+1)
 set(0)
 return set
}

function bindRoute() {
 let stage=0, position=0, frame
 const paths=[...document.querySelectorAll('.map-lines path')]
 const packet=q('#packet'), map=q('.map-art')
 function place(value) {
   position=value
   const segment=Math.min(3,Math.floor(value))
   const path=paths[segment]
   const pt=path.getPointAtLength(path.getTotalLength()*(value-segment))
   packet.setAttribute('cx',pt.x); packet.setAttribute('cy',pt.y)
   map.style.setProperty('--rider-x',pt.x/10+'%')
   map.style.setProperty('--rider-y',pt.y/5+'%')
 }
 function set(index) {
   stage=index
   q('#stage-name').textContent=route[index][0]
   q('#stage-desc').textContent=route[index][1]
   q('#advance').textContent=index===4?'Trace again ↺':'Follow request →'
   document.querySelectorAll('[data-stop]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
   cancelAnimationFrame(frame)
   const start=performance.now(),from=position
   function animate(now) {
     const t=document.documentElement.dataset.paused==='true'?1:Math.min(1,(now-start)/850)
     place(from+(index-from)*t*t*(3-2*t))
     if(t<1) frame=requestAnimationFrame(animate)
   }
   animate(start)
 }
 let manual=false
 function choose(i){manual=true;set(i)}
 document.querySelectorAll('[data-stop]').forEach((b,i)=>b.onclick=()=>choose(i))
 q('#advance').onclick=()=>choose((stage+1)%5)
 map.closest('.atlas').addEventListener('routeprogress',event=>{
   if(!manual && event.detail!==stage)set(event.detail)
 })
 new IntersectionObserver(entries=>{
   if(!entries[0].isIntersecting)manual=false
 }).observe(map.closest('.atlas'))
 set(0)
}

function bindCases() {
 const dialog=q('#case-dialog')
 document.querySelectorAll('[data-case]').forEach((b,i)=>b.onclick=()=>{
  const p=projects[i]
  q('#case-body').innerHTML=`<header class="case-cover"><small class="rubric">${p.kind}</small><h2 id="case-name">${p.name}</h2>${img(i?'sign':'forge')}<p>${p.intro}</p></header><article class="case-text"><p class="lead">${p.summary}</p>${[['The problem',p.problem],['My implementation',p.implementation],['Architecture',p.architecture],['Stack',p.stack],['Current status',p.status]].map(([title,body])=>`<h3>${title}</h3><p>${body}</p>`).join('')}${i?'<figure><img src="/assets/sign-samples.png" alt="Traffic sign sample images from the project dataset"><figcaption>Original dataset report from the repository</figcaption></figure>':''}<a class="ink-button" href="${github}/${p.repo}">View repository ↗</a></article>`
  dialog.showModal(); dialog.scrollTop=0; document.body.classList.add('modal-open')
 })
 q('.case-close').onclick=()=>dialog.close()
 dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'))
 dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
}
export function mountChapters() {
 q('.bench').outerHTML=seatedWorkbench()
 q('.hero').insertAdjacentHTML('afterbegin',`<div class="hero-land"></div><div class="sky-cloud">${cloud()}</div><img class="hero-lead" src="/assets/splitter.webp" alt="" aria-hidden="true">`)
 q('#chapters').innerHTML=sceneMarkup()
 bindPager('note',notes,([topic,title,body],i)=>{
  q('#note-content').innerHTML=`<small>${topic}</small><h3>${title}</h3><p>${body}</p>`
  q('.leaf-diagram').innerHTML=img(['splitter','disk','chip'][i])
  q('.hand').textContent=['Follow the input ↗','Trace a record ↗','Change one thing ↗'][i]
 })
 const setTool=bindPager('tool',toolkit,([name,cat,level,desc],i)=>{
  q('#tool-content').innerHTML=`<small>${cat} · ${level}</small><h3>${name}</h3><p>${desc}</p>`
  q('#tool-select').value=i
  document.querySelectorAll('[data-tool]').forEach((b,j)=>{
    let offset=(j-i+toolkit.length)%toolkit.length
    if(offset>toolkit.length/2)offset-=toolkit.length
    b.hidden=Math.abs(offset)>1
    b.dataset.position=offset
    b.setAttribute('aria-pressed',String(offset===0))
    b.title=toolMetaphors[j]
  })
 })
 q('#tool-select').onchange=e=>setTool(Number(e.target.value))
 document.querySelectorAll('[data-tool]').forEach((b,i)=>b.onclick=()=>setTool(i))
 bindPager('step',processSteps,([name,desc],i)=>{
  q('#step-content').innerHTML=`<h3>${name}</h3><p>${desc}</p>`
  q('.process').style.setProperty('--feed',i)
 })
 bindRoute();bindCases()
}
