import assert from 'node:assert/strict'
import { checkRelease } from './readiness.js'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'

// npm test starts the isolated PostgreSQL-backed Django live server. It then
// calls this script with the server URL to exercise the Vite development proxy.
const origin = process.argv[2]
if (!origin) {
  const python = process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python'
  const result = spawnSync(python, ['backend/manage.py','test','cms.test_public.PublicBrowserTests',
    '--keepdb','--noinput'], {stdio:'inherit'})
  if (result.error) throw result.error
  process.exit(result.status ?? 1)
}
const server = await createServer({server:{host:'127.0.0.1', port:5189,
  proxy:{'/api/': origin, '/media/': origin}}})
let browser
try {
  await server.listen()
  browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'})
  const page = await browser.newPage({reducedMotion:'reduce'})
  page.setDefaultTimeout(12000)
  await check(page)
  await page.close()
  await checkRelease(browser, origin)
} finally {
  await browser?.close()
  await server.close()
}

async function check(p) {
  const base = server.resolvedUrls.local[0]
  const errors = []
  p.context().on('weberror', event => errors.push(event.error().message))
  p.context().on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('/api/projects/missing')) errors.push(response.url())
  })
  await p.goto(base)
  await p.waitForSelector('.project-entry')
  await p.evaluate(() => document.fonts.ready)
  assert.deepEqual(await p.locator('main section').evaluateAll(nodes=>nodes.map(n=>n.id)),
    ['home','about','toolkit','work','interface','approach','contact'])
  assert.equal(await p.locator('.skill-group').count(),5)
  await p.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})))
  for(const [width,height] of [[1920,1080],[1902,868],[1440,900],[1366,768],[1280,900],[1024,768],[768,1024],[390,844],[360,800]]){
    await p.setViewportSize({width,height})
    assert(await p.locator('.bench').evaluate(el=>{
      const art=el.getBoundingClientRect()
      return art.top>=68 && art.bottom<=innerHeight && art.left+art.width*1169/1200<=innerWidth
    }),'Workstation clipped at '+width)
    await p.waitForFunction(()=>[...document.querySelectorAll('svg.loom')].every(svg=>{
      const box = svg.getBoundingClientRect()
      return Math.abs(svg.viewBox.baseVal.width - box.width)<.5 &&
        Math.abs(svg.viewBox.baseVal.height - box.height)<.5
    }))
    const result=await p.evaluate(()=>{
      const rect=s=>document.querySelector(s).getBoundingClientRect()
      const name=rect('h1'),art=rect('.bench')
      const wires=[...document.querySelectorAll('path.edge')].map(path=>{
        const svg=path.ownerSVGElement,box=svg.getBoundingClientRect()
        return [path.getPointAtLength(0),path.getPointAtLength(path.getTotalLength())].map(pt=>[pt.x+box.left,pt.y+box.top])
      })
      const outside=[...document.querySelectorAll('button, a:not(.skip), h1, h2, h3, p, summary, .technology')].filter(el=>{const r=el.getBoundingClientRect();return r.left<-.5||r.right>innerWidth+.5}).map(e=>e.className||e.textContent.slice(0,16))
      return [document.documentElement.scrollWidth,art.top>=name.bottom||art.left+art.width*105/1200>=name.right, wires.length,Math.max(...wires.slice(1).map(([a],i)=>Math.hypot(a[0]-wires[i][1][0],a[1]-wires[i][1][1]))),outside]
    })
    const [extent,clear,paths,gap,outside]=result
    assert.equal(extent,width)
    assert(clear,'Hero intersects the name')
    assert.equal(paths,7)
    assert(gap<1,'Cable discontinuity at '+width+'px: '+gap)
    assert.deepEqual(outside,[])
    if (process.env.REVIEW_DIR && [1440,390].includes(width)) {
      await p.screenshot({path:join(process.env.REVIEW_DIR,'world-'+width+'.jpg'),fullPage:true})
    }
    console.log(width+'x'+height+' layout passed')
  }
  await p.click('#menu');await p.keyboard.press('Escape');assert(await p.locator('#menu').evaluate(n=>n===document.activeElement))
  await p.click('#menu');await p.click('nav a[href="#about"]');await p.waitForSelector('nav a[href="#about"][aria-current]',{state:'attached'})
  for(const label of ['How I Think','Beyond the Code','The Developer']) {
    await p.click('#note-next')
    assert.equal(await p.textContent('#note-content small'),label)
  }
  await p.click('.actions .secondary');await p.waitForSelector('nav a[href="#toolkit"][aria-current]',{state:'attached'})
  for(let summary of await p.locator('summary').all()){await summary.click();assert(await summary.evaluate(n=>n.parentElement.open));await summary.click()}
  await p.click('.actions .primary')
  for(let entry of await p.locator('.project-entry').all()){
    const [tab]=await Promise.all([p.waitForEvent('popup'),entry.click()])
    await tab.waitForSelector('.detail')
    assert.equal(tab.url(),await entry.evaluate(a=>a.href))
    assert.equal(await tab.textContent('h1'),await entry.locator('h3').textContent())
    for (const width of [1440,360]) {
      await tab.setViewportSize({width,height:800})
      assert.equal(await tab.evaluate(()=>document.documentElement.scrollWidth),width)
    }
    assert.equal(await tab.locator('.detail img').first().evaluate(async img=>{await img.decode();return img.naturalWidth>0}),true)
    if (process.env.REVIEW_DIR) {
      await tab.screenshot({path:join(process.env.REVIEW_DIR,'case-360.jpg')})
    }
    await tab.close()
  }
  await p.goto(base+'projects/missing')
  await p.getByText('This project is unavailable.').waitFor()
  await p.goto(base);await p.waitForSelector('#interface')
  for(let i=0;i<5;i++){await p.click('[data-stop="'+i+'"]');assert.equal(await p.getAttribute('[data-stop="'+i+'"]','aria-pressed'),'true')}
  await p.click('#advance');assert.equal(await p.textContent('#stage-name'),'Browser')
  for(const step of ['Plan','Build','Test and refine','Understand']) {
    await p.click('#step-next')
    assert.equal(await p.textContent('.receipt[aria-hidden=false] h3'),step)
  }
  await p.click('footer a');assert.equal(await p.getAttribute('html','data-paused'),'true')
  await p.emulateMedia({reducedMotion:'no-preference'});await p.waitForSelector('html[data-paused=false]')
  await p.click('#motion');assert.equal(await p.getAttribute('html','data-paused'),'true')
  await p.click('#motion')
  await p.setViewportSize({width:1440,height:900})
  for (const id of ['home','about','toolkit','work','interface','approach','contact']) {
    await p.evaluate(id=>document.getElementById(id).scrollIntoView({behavior:'instant'}),id)
    await p.waitForSelector('nav a[href="#'+id+'"][aria-current="location"]')
  }
  await p.setViewportSize({width:360,height:800})
  await checkMotion(p)
  await checkCollections(p)
  assert.deepEqual(errors,[])
  console.log('Navigation, controls, motion, archive, details and content states passed')
}

async function checkCollections(p) {
  const states = await p.evaluate(async () => {
    const {loadView} = await import('/src/collections.js')
    const {projectEntry,skillGroup} = await import('/src/renderers.js')
    const box = document.querySelector('#project-list')
    const result = []
    let ready
    const loading = loadView(box,()=>new Promise(resolve=>{ready=resolve}),projectEntry,'Empty')
    result.push(box.getAttribute('aria-busy'))
    ready([])
    await loading
    result.push(box.textContent)
    let first = true
    await loadView(box,async()=>{
      if (first) {
        first=false
        throw new Error('Offline')
      }
      return [{name:'Skills',items:[{name:'Python'}]}]
    },skillGroup,'Empty')
    result.push(box.querySelector('button').textContent)
    box.querySelector('button').click()
    await new Promise(requestAnimationFrame)
    result.push(box.querySelector('.technology').textContent)
    const record={name:'<em>Title</em>'+'x'.repeat(150),slug:'sample',technologies:Array(30).fill('Technology')}
    await loadView(box,async()=>Array(100).fill(record),projectEntry,'Empty')
    result.push(box.children.length,!!box.querySelector('em'),box.scrollWidth<=box.clientWidth+1,
      box.querySelector('.print').textContent)
    return result
  })
  assert.deepEqual(states,['true','Empty','Try again','Python',100,false,true,'Illustration unavailable'])
}

async function checkMotion(p) {
  const capture = async (name) => {
    if (process.env.REVIEW_DIR) await p.screenshot({path:join(process.env.REVIEW_DIR,name+'.jpg')})
  }
  const seek = async fraction => {
    await p.evaluate(value=>{
      const region = document.querySelector('#approach')
      const travel = region.offsetHeight - region.firstElementChild.offsetHeight
      const y = scrollY + region.getBoundingClientRect().top + travel*value
      window.scrollTo({top:y,behavior:'instant'})
    },fraction)
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  }
  for (const width of [1440,390,360]) {
    await p.setViewportSize({width,height:width===1440?900:800})
    await p.waitForSelector('#approach.guided')
    await p.evaluate(()=>document.querySelector('#interface').scrollIntoView({behavior:'instant'}))
    await p.click('[data-stop="2"]')
    await p.waitForFunction(()=>Number(document.querySelector('.atlas-frame').dataset.location)===2)
    assert.equal(await p.textContent('#stage-name'),'Backend')
    await p.waitForFunction(()=>document.querySelector('#stage-desc').getBoundingClientRect().bottom<=innerHeight)
    await capture('request-'+width)
    await p.evaluate(()=>window.scrollBy({top:70,behavior:'instant'}))
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    assert.equal(await p.getAttribute('[data-stop="2"]','aria-pressed'),'true')
    for (const index of [0,1,2,3,2,1,0]) {
      await seek((index+.5)/4)
      await p.waitForFunction(i=>Number(document.querySelector('.press').style.getPropertyValue('--feed'))===i,index)
      assert.equal(await p.locator('.receipt[aria-hidden=false]').count(),1)
      const layout = await p.locator('.press-layout').boundingBox()
      assert(layout.y>=68 && layout.y+layout.height<=p.viewportSize().height)
      if (index===3) await capture('press-'+width)
    }
    await seek(.375)
    await seek(.5)
    const midFeed = await p.evaluate(()=>Number(document.querySelector('.press').style.getPropertyValue('--feed')))
    assert(Math.abs(midFeed-1.5)<.06,'Between stops, paper should travel continuously')
    await seek(.375)
    await p.click('#step-next')
    await p.waitForFunction(()=>document.querySelector('.press').style.getPropertyValue('--feed')==='2.0000')
    await p.evaluate(()=>document.querySelector('#about').scrollIntoView({behavior:'instant'}))
    await p.focus('#note-next')
    await p.keyboard.press('Enter')
    await p.waitForSelector('.turning-leaf',{state:'attached'})
    if (process.env.REVIEW_DIR) {
      await p.waitForTimeout(120)
      await capture('turn-'+width)
    }
    await p.waitForSelector('.turning-leaf',{state:'detached'})
    assert.equal(await p.evaluate(()=>document.activeElement.id),'note-next')
    await p.click('#note-prev')
    await p.emulateMedia({reducedMotion:'reduce'})
    await p.waitForSelector('html[data-paused=true]')
    assert.equal(await p.locator('.turning-leaf,.guided').count(),0)
    await p.click('#step-next')
    assert.equal(await p.locator('.receipt[aria-hidden=false]').count(),1)
    await p.emulateMedia({reducedMotion:'no-preference'})
  }
  await p.setViewportSize({width:844,height:390})
  await p.waitForSelector('#approach:not(.guided)',{state:'attached'})
  await p.setViewportSize({width:360,height:800})
  await p.emulateMedia({reducedMotion:'reduce'})
  console.log('Printer progression, reverse travel, controls, notebook focus and motion changes passed')
}
