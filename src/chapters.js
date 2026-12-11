import { github,notes,toolkit,route,projects,processSteps } from './content.js'
import { instrument,spools,projectPlate } from './drawings.js'
import './chapters.css'
const $ = s => document.querySelector(s)
const choices = (items, attr) => items.map(([label],i)=>`<button ${attr}="${i}" aria-pressed="${i===0}">${label}</button>`).join('')
export function mountChapters() {
 $('#chapters').innerHTML = `<section id="about" class="chapter about"><img class="traveller" src="/assets/technician.webp" loading="lazy" alt="The same technician floats along a loop of cable."><div class="thread">${spools()}</div><div class="section-tag">About me</div><div class="about-layout"><h2>The person<br>behind the <em>code.</em></h2><div class="note"><div class="choices">${choices(notes,'data-note')}</div><div id="note-body" aria-live="polite"></div></div></div></section>
 <section id="toolkit" class="chapter tools"><div class="section-tag">Technology toolkit</div><h2>On my <em>workbench.</em></h2><div class="tool-layout"><div class="tool-choices">${choices(toolkit,'data-tool')}</div><div id="tool-body" class="tool-body" aria-live="polite"></div></div></section>
 <section id="interface" class="chapter path-section"><div class="section-tag">Behind the interface</div><h2>What happens<br>after you <em>click?</em></h2><div class="route"><svg class="route-line" preserveAspectRatio="none" viewBox="0 0 1000 100" aria-hidden="true"><path id="wire" d="M100 55 Q200 0 300 55 T500 55 T700 55 T900 55" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 6"/><circle id="signal" r="6" fill="currentColor" cx="100" cy="55"/></svg>${route.map(([name],i)=>`<button data-stage="${i}" aria-pressed="${i===0}">${instrument(i)}<span>${name}</span></button>`).join('')}</div><div class="route-info"><div id="stage-body" aria-live="polite"></div><button class="outline" id="advance">Follow request →</button></div></section>
 <section id="work" class="chapter work"><div class="section-tag">Selected work</div><h2>Project <em>files.</em></h2><div class="project-tabs">${choices(projects.map(p=>[p.name]),'data-project')}</div><div id="project-body"></div></section>
 <section id="approach" class="chapter approach"><div class="section-tag">How I build</div><div class="process-layout"><div class="process-art"><h2>Piece by <em>piece.</em></h2><svg viewBox="0 0 360 220" aria-hidden="true"><g id="assembly">${[0,1,2,3].map((_,i)=>`<g style="--i:${i}"><path d="m70 110 120-54 93 48-120 58z" fill="${['#496455','#78947e','#a4bca3','#d4e6c9'][i]}" stroke="#324636" stroke-width="2"/><path d="m95 112 60-25 40 19 48-20m-122 39 47-19 17 8 37-16" fill="none" stroke="#506e55"/></g>`).join('')}</g></svg></div><div class="process-list">${processSteps.map(([n,d],i)=>`<button data-step="${i}" aria-pressed="${i===0}"><small>0${i+1}</small><span><strong>${n}</strong><span>${d}</span></span></button>`).join('')}</div></div></section>
 <section id="contact" class="chapter contact"><div class="section-tag">Contact</div><h2>Let’s build<br><em>something.</em></h2><a class="primary" href="${github}">Find me on GitHub ↗</a><div class="night" aria-hidden="true">${spools()}<img src="/assets/workstation.webp" alt="" loading="lazy"></div><footer><span>RHUTIK BHOIR</span><a href="#home">Back to top ↑</a></footer></section>`
 function select(attr,i) {
   document.querySelectorAll('['+attr+']').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 }
 function bind(attr,update) {
   document.querySelectorAll('['+attr+']').forEach((b,i)=>b.onclick=()=>update(i))
   update(0)
 }
 bind('data-note',i=>{select('data-note',i);$('#note-body').innerHTML=`<h3>${notes[i][1]}</h3><p>${notes[i][2]}</p>`})
 bind('data-tool',i=>{select('data-tool',i);const [name,cat,level,desc]=toolkit[i];$('#tool-body').innerHTML=`<small class="mono">${cat} / ${level}</small><h3>${name}</h3><p>${desc}</p><div class="tool-object">${instrument([2,0,2,3,4,2,1,2,0][i])}</div>`})
 let stage=0, playback, stops=[]
 function layWire() {
   const routeBox=$('.route').getBoundingClientRect()
   const centers=Array.from(document.querySelectorAll('.route button svg'),el=>{
     const box=el.getBoundingClientRect()
     return {x:box.left+box.width/2-routeBox.left,y:box.top+box.height/2-routeBox.top}
   })
   const wire=$('#wire')
   $('.route-line').setAttribute('viewBox',`0 0 ${routeBox.width} ${routeBox.height}`)
   let path=`M${centers[0].x} ${centers[0].y}`
   stops=[0]
   for(let i=1;i<centers.length;i++){
     const a=centers[i-1],b=centers[i]
     path+=` Q${(a.x+b.x)/2} ${(a.y+b.y)/2+(i%2?22:-22)} ${b.x} ${b.y}`
     wire.setAttribute('d',path)
     stops.push(wire.getTotalLength())
   }
   $('#signal').setAttribute('cx',centers[stage].x)
   $('#signal').setAttribute('cy',centers[stage].y)
 }
 layWire()
 new ResizeObserver(layWire).observe($('.route'))
 function showStage(i) {
   const previous=stage
   stage=i;select('data-stage',i)
   $('#stage-body').innerHTML=`<h3>${route[i][0]}</h3><p>${route[i][1]}</p>`
   $('#advance').textContent=i===4?'Trace again ↺':'Follow request →'
   cancelAnimationFrame(playback)
   const wire=$('#wire'),start=performance.now()
   function move(now) {
    const t=document.documentElement.dataset.paused === 'true'?1:Math.min(1,(now-start)/520)
    const point=wire.getPointAtLength(stops[previous]+(stops[i]-stops[previous])*t)
    $('#signal').setAttribute('cx',point.x);$('#signal').setAttribute('cy',point.y)
    if(t<1) playback=requestAnimationFrame(move)
   }
   move(start)
 }
 bind('data-stage',showStage)
 $('#advance').onclick=()=>showStage((stage+1)%route.length)
 bind('data-project',i=>{
  select('data-project',i);const p=projects[i]
  $('#project-body').innerHTML=`<article class="project p${i}"><figure><div class="plate">${projectPlate(i)}</div><figcaption>Concept illustration &nbsp; / &nbsp; ${p.kind}</figcaption></figure><div class="project-copy"><small class="mono">${p.kind}</small><h3>${p.name}</h3><h4>${p.intro}</h4><p>${p.summary}</p><details><summary>Read case study</summary><div class="case"><h4>The problem</h4><p>${p.problem}</p><h4>My implementation</h4><p>${p.implementation}</p><h4>Architecture</h4><p>${p.architecture}</p><h4>Stack and status</h4><p>${p.stack}. ${p.status}</p>${i?'<figure><img loading="lazy" src="/assets/sign-samples.png" alt="Traffic sign examples from the SignaVision AI dataset report"><figcaption>Dataset sample sheet from the project repository</figcaption></figure>':''}</div></details><a class="repo" href="${github}/${p.repo}">GitHub repository ↗</a></div></article>`
 })
 function step(i){select('data-step',i);$('#assembly').style.setProperty('--stage',i)}
 bind('data-step',step)
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)step(Number(e.target.dataset.step))},{rootMargin:'-38% 0px -40% 0px'})
 document.querySelectorAll('[data-step]').forEach(b=>observer.observe(b))
 const reveal=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('in-view',e.isIntersecting)})
 document.querySelectorAll('.chapter,.hero').forEach(el=>reveal.observe(el))
}

