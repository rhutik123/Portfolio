import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const base = process.argv[2]
const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'msedge'})
const dir = process.env.REVIEW_DIR
const errors = []
async function capture(page,name,fullPage=true) {
  await page.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].filter(i=>!i.hidden).map(i=>{i.loading='eager';return i.decode()}))
  })
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
  if (dir) await page.screenshot({path:join(dir,name+'.jpg'),quality:90,fullPage})
}
async function inspect(page,name) {
  await page.waitForSelector('.story')
  assert.equal(await page.locator('.project-entry,.archive,#chapters').count(),0)
  assert.equal(await page.locator('h1').count(),1)
  assert.equal(await page.locator('.detail-cover').count(),1)
  assert.equal(await page.locator('.detail h1').textContent(),'DataForge')
  await capture(page,name)
  return page.evaluate(async()=>{
    for(let y=0;y<document.body.scrollHeight;y+=innerHeight*.72){
      scrollTo({top:y,behavior:'instant'})
      await new Promise(requestAnimationFrame)
      if(document.querySelectorAll('.detail-cover').length!==1) throw Error('Duplicated hero')
    }
    scrollTo({top:0,behavior:'instant'})
    return [...document.querySelectorAll('.detail,.detail *')].map(el=>{
      const r=el.getBoundingClientRect()
      return [el.tagName,el.className,el.textContent,r.x,r.y,r.width,r.height]
    })
  })
}
try {
  const owner=await browser.newContext({reducedMotion:'reduce'})
  const visitor=await browser.newContext({reducedMotion:'reduce'})
  for(const ctx of [owner,visitor]){
    ctx.setDefaultTimeout(10000)
    ctx.on('weberror',e=>errors.push(e.error().message))
    ctx.on('response',r=>{if(r.status()>=400) errors.push(r.url())})
  }
  const p=await owner.newPage()
  const go=path=>p.goto(base+'/owner/'+path)
  await go('login/')
  await p.fill('#id_username','owner')
  await p.fill('#id_password',readFileSync(0,'utf8').trim())
  await p.click('.primary')
  const draft = new Map()
  let previewUrl
  for(const width of [1440,768,390]){
    await p.setViewportSize({width,height:900})
    await go('projects/')
    const row=p.locator('tr').filter({hasText:'DataForge'})
    assert.equal(await row.count(),1)
    const preview=row.getByText('Preview')
    previewUrl=await preview.getAttribute('href')
    const [tab]=await Promise.all([p.waitForEvent('popup'),preview.click()])
    await tab.setViewportSize({width,height:900})
    draft.set(width,await inspect(tab,'draft-'+width))
    await tab.close()
    await row.locator('.record').click()
    await capture(p,'edit-'+width)
    await go('projects/new/')
    await capture(p,'create-'+width)
    await go('technologies/')
    await capture(p,'catalog-'+width,false)
    await p.selectOption('[name=category]','programming-languages')
    await p.getByRole('button',{name:'Filter'}).click()
    await p.waitForSelector('a:text("Clear filters")')
    assert.equal(await p.locator('tbody tr').count(),2)
    await p.locator('.record').first().click()
    await capture(p,'technology-'+width)
    await go('media/')
    await capture(p,'media-'+width)
  }
  assert.equal((await visitor.request.get(base+previewUrl,{maxRedirects:0})).status(),302)
  assert.equal((await visitor.request.get(base+'/projects/dataforge')).status(),404)
  await go('projects/')
  await p.locator('tr').filter({hasText:'DataForge'}).getByRole('button',{name:'Publish',exact:true}).click()
  await p.waitForSelector('.success')
  const publicTab=await visitor.newPage()
  for(const width of [1440,768,390]){
    await p.setViewportSize({width,height:900})
    await capture(p,'dashboard-'+width)
    await publicTab.setViewportSize({width,height:900})
    await publicTab.goto(base+'/projects/dataforge')
    assert.deepEqual(await inspect(publicTab,'public-'+width),draft.get(width))
  }
  await p.locator('tr').filter({hasText:'DataForge'}).getByRole('button',{name:'Unpublish'}).click()
  await p.waitForSelector('button[value=publish]')
  assert.deepEqual(await (await visitor.request.get(base+'/api/projects')).json(),[])
  assert.deepEqual(errors,[])
  console.log('One private and public DataForge layout matched at 1440, 768 and 390. Editor screens passed.')
} finally {await browser.close()}
