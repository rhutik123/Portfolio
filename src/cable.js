// Endpoints use the same horizontal fraction and vertical tangent on both
// sides of each seam. Geometry inside a scene follows its rendered objects.
const ns = 'http://www.w3.org/2000/svg'
const clamp = n => Math.max(0, Math.min(1, n))
const layers = ['shadow','edge','sleeve','rib','shine']
const routes = new Map()

function wire(element) {
  const svg = document.createElementNS(ns,'svg')
  svg.setAttribute('class','loom')
  svg.setAttribute('aria-hidden','true')
  svg.innerHTML = layers.map(name => `<path class="${name}"/>`).join('') +
    '<g class="socket"><rect x="-11" y="-7" width="22" height="14" rx="3" fill="#d6bf8d" stroke="#213329" stroke-width="2"/><path d="M-6 -6v12M-2 -6v12M5 -6v12" stroke="#625942" stroke-width="2"/></g>'
  const light=document.createElement('span')
  light.className='cable-light'
  light.setAttribute('aria-hidden','true')
  element.append(svg,light)
  return svg
}

function layout(scene, svg) {
  const box=scene.getBoundingClientRect()
  const w=box.width,h=box.height
  const compact=w<=760
  const anchor=(selector,u,v)=>{
    const rect=scene.querySelector(selector).getBoundingClientRect()
    return [rect.left-box.left+rect.width*u,rect.top-box.top+rect.height*v]
  }
  let d='',socket
  const start=x=>{d='M'+x*w+' 0'}
  const curve=(...points)=>{d+=' C'+points.join(' ')}
  const exit=(x,y,end)=>curve(x,y,end*w,h-32,end*w,h)
  switch(scene.id || 'atlas') {
    case 'home': {
      const [x,y]=anchor('.bench',.826,.691)
      socket=[x,y]
      d='M'+x+' '+y
      if(compact){
        curve(x,y+44,w*.965,y+10,w*.965,y+68)
        exit(w*.965,h*.81,.95)
      }else{
        curve(x,y+58,w*.79,y+36,w*.76,y+65)
        exit(w*.74,h-43,.64)
      }
      break
    }
    case 'about': {
      start(compact?.95:.64)
      const [x,y]=anchor('.book-left',.46,.46)
      const titleBottom=anchor('.journal-title',0,1)[1]
      curve(w*(compact?.95:.64),titleBottom+32,x,titleBottom-14,x,y)
      curve(x,y+75,w*.08,h*.52,w*.08,h*.75)
      exit(w*.08,h*.96,compact?.93:.72)
      break
    }
    case 'toolkit': {
      start(compact?.93:.72)
      const [x,y]=anchor('.turntable',.5,.54)
      socket=[x,y]
      curve((compact?.93:.72)*w,compact?y*.79:h*.18,x,y-70,x,y)
      curve(x,y+95,w*.95,y+65,w*.965,h*.67)
      exit(w*.98,h*.92,compact?.96:.86)
      break
    }
    case 'atlas': {
      start(compact?.96:.86)
      const [left,top]=anchor('.map-art',0,0)
      const [right,bottom]=anchor('.map-art',1,1)
      const pt=(x,y)=>[left+(right-left)*x/1000,top+(bottom-top)*y/500]
      curve((compact?.96:.86)*w,top+55,...pt(130,-30),...pt(130,275))
      const stops=[d]
      for(const path of scene.querySelectorAll('.map-lines path')){
        const coords=path.getAttribute('d').match(/-?[\d.]+/g).map(Number)
        const mapped=[]
        for(let i=2;i<coords.length;i+=2)mapped.push(...pt(coords[i],coords[i+1]))
        curve(...mapped.slice(0,6))
        if(mapped.length>6)d+=' S'+mapped.slice(6).join(' ')
        stops.push(d)
      }
      svg.dataset.stops=JSON.stringify(stops)
      curve(...pt(180,510),w*.025,bottom-35,w*.025,bottom)
      exit(w*.025,bottom+16,.025)
      break
    }
    case 'work': {
      start(.025)
      const [x,y]=anchor('.exhibit-0',.32,.6)
      const [a,b]=anchor('.exhibit-1',.6,.62)
      curve(.025*w,y*.72,x-55,y,x,y)
      if(compact){
        curve(x+60,y+50,w*.95,y+30,w*.95,(y+b)/2)
        curve(w*.95,b-30,a+40,b,a,b)
      }else curve(x+100,y+80,a-95,b-40,a,b)
      exit(a,b+90,compact?.055:.09)
      break
    }
    case 'approach': {
      start(compact?.055:.09)
      const [x,y]=anchor('.process-reader',.46,.72)
      curve((compact?.055:.09)*w,h*.25,.025*w,y,x,y)
      exit(x+60,y+40,.76)
      break
    }
    case 'contact': {
      start(.76)
      const [x,y]=anchor('.dish',.474,.09)
      socket=[x,y]
      curve(.76*w,h*.2,w*.96,h*.13,w*.945,h*.34)
      curve(w*.93,h*.52,x,y-88,x,y)
      break
    }
  }
  svg.setAttribute('viewBox',`0 0 ${w} ${h}`)
  const plug=svg.querySelector('.socket')
  plug.style.display=socket?'':'none'
  if(socket)plug.setAttribute('transform',`translate(${socket.join(' ')}) rotate(90)`)
  const path=svg.querySelector('.edge')
  const pulse=scene.querySelector('.cable-light')
  const stops=JSON.parse(svg.dataset.stops || '[]').map(segment=>{
    path.setAttribute('d',segment)
    return path.getTotalLength()
  })
  svg.querySelectorAll(':scope > path').forEach(line=>line.setAttribute('d',d))
  const length=path.getTotalLength()
  routes.set(scene,{svg,path,pulse,length,stops})
}

export function installCable(refresh){
  const observer=new ResizeObserver(entries=>{
    for(const {target} of entries)layout(target,routes.get(target).svg)
    refresh()
  })
  for(const scene of document.querySelectorAll('.hero,.spread:not(.atlas),.atlas-frame')){
    const svg=wire(scene)
    layout(scene,svg)
    observer.observe(scene)
    scene.querySelectorAll('.dish,.process-reader,.bench').forEach(el=>{
      const update=()=>{layout(scene,svg);refresh()}
      el.addEventListener('load',update)
      if(el.matches('.bench'))el.addEventListener('animationend',update,{once:true})
    })
  }
  document.fonts.ready.then(()=>{
    for(const [scene,{svg}] of routes)layout(scene,svg)
    refresh()
  })
}

export function traceCable(el,box,paused) {
  const scene=el.id==='interface'?el.firstElementChild:el
  const cable=routes.get(scene)
  if(!cable)return
  const {pulse,length,stops}=cable
  const mid=innerHeight*.5
  let fraction=(mid-box.top)/box.height
  if(el.id==='home')fraction=scrollY/Math.max(1,scrollY+box.bottom-mid)
  if(el.id==='contact')fraction=(mid-box.top)/Math.max(1,box.height-mid)
  let offset=length*clamp(fraction)
  if(stops.length){
    const step=Number(scene.dataset.location || 0)
    const i=Math.min(3,Math.floor(step))
    offset=stops[i]+(stops[i+1]-stops[i])*(step-i)
    const pinned=box.height>scene.offsetHeight+2
    const map=scene.querySelector('.map-art').getBoundingClientRect()
    const entry=pinned?mid:map.top-box.top
    const exit=pinned?scene.offsetHeight-mid:box.bottom-map.bottom
    if(step===0)offset=stops[0]*clamp((mid-box.top)/Math.max(1,entry))
    if(step===4)offset=stops[4]+(length-stops[4])*clamp(1-(box.bottom-mid)/Math.max(1,exit))
  }
  pulse.style.visibility=paused||fraction<0||fraction>1?'hidden':'visible'
  if(pulse.style.visibility==='visible'){
    const point=cable.path.getPointAtLength(offset)
    pulse.style.transform=`translate3d(${point.x-5}px,${point.y-5}px,0)`
  }
}