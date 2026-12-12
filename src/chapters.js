import { github, notes, toolkit, route, projects, processSteps } from './content.js'
import { cloud, seatedWorkbench } from './drawings.js'
import './chapters.css'
import { exampleMarkup } from './examples.js'

const assets = '/assets/'
const propNames = ['reader','crt','server','disk','splitter','cargo','radio','chip','optic']
const toolMetaphors = ['Punch-tape reader','Browser display','Service tower','Magnetic archive','Branching lead','Container stack','Radio relay','Processor cartridge','Optical analyser']
const img = (file, cls='', alt='') => `<img class="${cls}" src="${assets}${file}.webp" alt="${alt}" loading="lazy" draggable="false">`
const q = s => document.querySelector(s)
const rider = cls => img('technician','rider '+cls)
const pager = (id,label) => `<div class="pager" aria-label="${label}"><button id="${id}-prev" aria-label="Previous ${label}">←</button><output id="${id}-count"></output><button id="${id}-next" aria-label="Next ${label}">→</button></div>`
const groups = [
  ['Programming',[0,1]], ['Backend & data',[2,3]],
  ['Tools & systems',[4,5,6]], ['Machine learning',[8,7]]
]
function skillIndex(){
  return groups.map(([group,items])=>`<div><span>${group}</span>${items.map(i=>`<button data-skill="${i}" aria-pressed="false">${toolkit[i][0]}</button>`).join('')}</div>`).join('')
}
const routePoints = [[13,55],[34,47],[57,24],[89,36],[16,72]]
const stagePaths = ['M130 275 C140 330 240 265 340 235','M340 235 C430 242 450 120 570 120','M570 120 C688 92 785 216 890 180','M890 180 C955 305 710 400 561 432 S288 468 160 360']
const routeWire = stagePaths.map(d=>`<path d="${d}"/>`).join('')
function sceneMarkup() {
 return `<section id="about" class="spread journal">
 
 <div class="journal-title"><span class="rubric">About me</span><h2>The person<br>behind the code.</h2></div>
 <div class="journal-book"><div class="book-left"><div class="leaf-diagram">${img('splitter')}</div><span class="hand">Follow the input ↗</span></div>
 <div class="book-right"><small class="folio">RHUTIK’S FIELD NOTES</small><article id="note-content" aria-live="polite"></article>${pager('note','notebook page')}</div></div>
 ${rider('journal-rider')}<div class="loose-leaf" aria-hidden="true"><i></i><i></i><i></i></div>
 </section>
 <section id="toolkit" class="spread hangar"><div class="terrain" aria-hidden="true"></div>
 <div class="chapter-title"><span class="rubric">The parts bench</span><h2>Technical <em>skills.</em></h2></div>
 <div class="skill-index" aria-label="Select a technology">${skillIndex()}</div>
 <div class="workbench" id="examples"><div class="program" id="code-view"></div><div class="mechanism">
 <div class="parts-stage"><div class="rail"></div>${img('repair','rider bench-rider')}
 <div class="turntable"><div class="turn-ring"></div>${toolkit.map(([name],i)=>`<button class="part" data-tool="${i}" aria-label="Inspect ${name}">${img(propNames[i])}<span>${name}</span></button>`).join('')}</div></div>
 <div class="parts-selector">${pager('tool','technology')}</div></div>
 <div class="caption-sheet" id="tool-content" aria-live="polite"></div></div>
 </section>
 <section id="interface" class="spread atlas"><div class="atlas-frame"><div class="atlas-title"><span class="rubric">Behind the interface · Opening an order</span><h2>Follow the <em>request.</em></h2></div>
 <div class="map-art"><img class="map-base" src="/assets/map.webp" loading="lazy" alt="A CRT on a cliff, a cable bridge, a service building and a circular archive share a mountain valley.">
 <svg viewBox="0 0 1000 500" preserveAspectRatio="none" class="map-lines" aria-hidden="true"><g>${routeWire}</g><circle id="packet" r="9" fill="#ff9c6f" stroke="#22291e" stroke-width="4"/></svg>
 ${route.map(([name],i)=>`<button class="map-pin" style="left:${routePoints[i][0]}%;top:${routePoints[i][1]}%" data-stop="${i}" aria-label="Trace ${name}"><b>${i+1}</b><span>${name}</span></button>`).join('')}
 ${rider('map-rider')}</div>
 <div class="atlas-legend"><strong id="stage-name"></strong><div aria-live="polite"><b id="stage-tech"></b><p id="stage-desc"></p></div><button id="advance" class="ink-button"></button></div></div></section>
 <section id="work" class="spread archive">
 <div class="chapter-title"><span class="rubric">The project archive</span><h2>Selected <em>work.</em></h2></div>
 <div class="archive-floor"></div><div class="exhibits">${projects.map((p,i)=>`<button class="exhibit exhibit-${i}" data-case="${i}" aria-label="Open the ${p.name} case study"><span class="exhibit-type">${p.kind}</span><strong>${p.name}</strong>${img(i?'sign':'forge','exhibit-object')}<span class="project-proof"><b>${p.stack}</b><span>${i?'Classifies 43 types of road sign and highlights the image regions behind each prediction.':'Generates linked tables from a schema and streams records to export files.'}</span></span><span class="ticket">Read case study ↗</span></button>`).join('')}</div>
 ${rider('archive-rider')}<small class="archive-credit">Concept illustrations of the projects</small></section>
 <section id="approach" class="spread process"><div class="paper-strip"><div class="strip-heading"><span class="rubric">How I build</span><h2>One pass<br> at a time.</h2></div><div class="process-print"><div id="step-content" aria-live="polite"></div>${pager('step','build step')}</div></div>${img('reader','process-reader')}</section>
 <section id="contact" class="spread observatory"><div class="stars"></div><div class="moon"></div><div class="night-ridge"></div><span class="rubric">Contact</span><h2>Let’s build<br><em>something.</em></h2><a class="ink-button" href="${github}">GitHub · @rhutik123 ↗</a>${img('closing','dish','The developer sits on the rim of a satellite dish under the moon.')}<footer><span>RHUTIK BHOIR</span><a href="#home">Back to the workstation ↑</a></footer></section>
 <dialog id="case-dialog" aria-labelledby="case-name"><button class="case-close" aria-label="Close case study">Close ×</button><div id="case-body" tabindex="0" aria-label="Case study content"></div></dialog>`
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
 map.closest('.atlas').addEventListener('routeprogress',event=>{
   if(manual || position===event.detail)return
   const nearest=Math.round(event.detail)
   if(nearest!==stage)set(nearest,false)
   cancelAnimationFrame(frame)
   place(event.detail)
 })
 new IntersectionObserver(entries=>{
   if(!entries[0].isIntersecting)manual=false
 }).observe(map.closest('.atlas'))
 set(0)
}

let opener
function openCase(i,button) {
 opener=button
 const dialog=q('#case-dialog')

  const p=projects[i]
  const capture=i?'signavision-overview':'dataforge-relational'
  const caption=i?'SignaVision AI · Streamlit overview':'DataForge · Relational dataset builder'
  const screenshot=`<figure class="app-shot"><a href="/assets/${capture}.jpg" target="_blank" rel="noopener"><img src="/assets/${capture}.jpg" alt="${caption}"></a><figcaption>${caption} · Open full size ↗</figcaption></figure>`
  const decision=i?'The predictor loads the trained model once and reuses it for subsequent images. Grad-CAM provides a second view of each result by highlighting influential regions.':'The generator yields batches of rows to the export writer. This bounds the number of rows held in memory, even when the output file is large.'
  const source=i?'src/prediction/predictor.py':'generator/services/generation.py'
  q('#case-body').dataset.project=p.repo
  q('#case-body').innerHTML=`<header class="case-cover"><small class="rubric">${p.kind}</small><h2 id="case-name">${p.name}</h2>${img(i?'sign':'forge')}<p>${p.intro}</p></header><article class="case-text"><p class="stack">${p.stack}</p><p class="lead">${p.summary}</p>${i?'':screenshot}${[['The problem',p.problem],['My implementation',p.implementation],['Technical decision',decision],['Architecture',p.architecture],['Current status',p.status]].map(([title,body])=>`<h3>${title}</h3><p>${body}</p>`).join('')}${i?screenshot:''}<a class="source-link" href="${github}/${p.repo}/blob/HEAD/${source}">Read the ${i?'prediction':'generation'} code ↗</a>${i?'<figure><img src="/assets/sign-samples.png" alt="Traffic sign sample images from the project dataset"><figcaption>Original dataset report from the repository</figcaption></figure>':''}<a class="ink-button" href="${github}/${p.repo}">View repository ↗</a></article>`
  document.body.classList.add('modal-open')
  dialog.showModal()
  q('#case-body').scrollTop=0
  q('.case-close').focus({preventScroll:true})
}
function bindCases(){
 const dialog=q('#case-dialog')
 document.querySelectorAll('[data-case]').forEach((b,i)=>b.onclick=()=>openCase(i,b))
 q('.case-close').onclick=()=>dialog.close()
 dialog.addEventListener('close',()=>{
   if(dialog.open)return
   document.body.classList.remove('modal-open')
   requestAnimationFrame(()=>{
     if(!dialog.open && opener?.isConnected) opener.focus({preventScroll:true})
   })
 })
 dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
}
export function mountChapters() {
 q('.bench').outerHTML=seatedWorkbench()
 q('.hero').insertAdjacentHTML('afterbegin',`<div class="hero-land"></div><div class="sky-cloud">${cloud()}</div><img class="hero-lead" src="/assets/splitter.webp" alt="" aria-hidden="true">`)
 q('#chapters').innerHTML=sceneMarkup()
 bindPager('note',notes,([topic,title,body],i)=>{
  const principles=['Trace the input before changing the code.','Check the links between tables.','Change one variable and compare the result.']
  q('#note-content').innerHTML=`<div class="page-ink"><small>${topic}</small><h3>${title}</h3><p>${body}</p><aside>${principles[i]}</aside></div>`
  q('.leaf-diagram').innerHTML=img(['splitter','disk','chip'][i])
  q('.hand').textContent=['Follow the input ↗','Trace a record ↗','Change one thing ↗'][i]
 })
 const setTool=bindPager('tool',toolkit,([name,cat,,desc],i)=>{
  const related=[[0,1],[],[0],[0,1],[0,1],[],[],[],[1]][i]
  const references=related.map(index=>`<button data-related="${index}">${projects[index].name} ↗</button>`).join(' ')
  q('#tool-content').innerHTML=`<small>${i===1?'Frontend · HTML / CSS':i===8?'Data · TensorFlow / Keras':cat}</small><h3>${name}</h3><p>${desc}</p><div class="related">${references}</div>`
  q('#tool-content').querySelectorAll('button').forEach(link=>link.onclick=()=>openCase(Number(link.dataset.related),link))
  const jack=q('.hangar .sleeve')
  if(jack && document.documentElement.dataset.paused!=='true') jack.animate([{stroke:'#d6ff99'},{stroke:'#609b74'}],{duration:560})
  q('#code-view').innerHTML=exampleMarkup(i)
  q('.hangar').dataset.skill=i
  document.querySelectorAll('.skill-index button').forEach(button=>{
    button.setAttribute('aria-pressed',String(Number(button.dataset.skill)===i))
  })
  document.querySelectorAll('[data-tool]').forEach((b,j)=>{
    let offset=(j-i+toolkit.length)%toolkit.length
    if(offset>toolkit.length/2)offset-=toolkit.length
    b.hidden=Math.abs(offset)>1
    b.dataset.position=offset
    b.setAttribute('aria-pressed',String(offset===0))
    b.title=toolMetaphors[j]
  })
 })
 document.querySelectorAll('.specialties a, .skill-index button').forEach(button=>{
   button.onclick=event=>{
     setTool(Number(button.dataset.skill))
     if(matchMedia('(max-width: 1000px)').matches){
       event.preventDefault()
       q('.workbench').scrollIntoView({block:'start'})
     }
   }
 })
 document.querySelectorAll('[data-tool]').forEach((b,i)=>b.onclick=()=>setTool(i))
 bindPager('step',processSteps,([name,desc],i)=>{
  q('#step-content').innerHTML=`<div class="stamp">Pass 0${i+1}</div><h3>${name}</h3><p>${desc}</p><div class="feed-track" aria-hidden="true">${processSteps.map((_,n)=>`<i class="${n<=i?'printed':''}"></i>`).join('')}</div>`
  q('.process').style.setProperty('--feed',i)
 })
 bindRoute();bindCases()
}
