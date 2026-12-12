import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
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
  for(const width of [1920,1440,1280,1024,768,390,360]){
    await p.setViewportSize({width,height:900})
    await p.waitForTimeout(140)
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
    assert(gap<1,'Cable discontinuity at '+width)
    assert.deepEqual(outside,[])
    console.log(width+'px layout passed')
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
    await tab.close()
  }
  await p.goto(base+'projects/missing')
  await p.getByText('This project is unavailable.').waitFor()
  await p.goto(base);await p.waitForSelector('#interface')
  for(let i=0;i<5;i++){await p.click('[data-stop="'+i+'"]');assert.equal(await p.getAttribute('[data-stop="'+i+'"]','aria-pressed'),'true')}
  await p.click('#advance');assert.equal(await p.textContent('#stage-name'),'Browser')
  for(const step of ['Plan','Build','Test and refine','Understand']) {
    await p.click('#step-next')
    assert.equal(await p.textContent('#step-content h3'),step)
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
  await checkCollections(p)
  assert.deepEqual(errors,[])
  console.log('Navigation, controls, motion, archive, details and content states passed')
}

async function checkCollections(p) {
  const states = await p.evaluate(async () => {
    const {loadView,projectEntry,skillGroup} = await import('/src/collections.js')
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
