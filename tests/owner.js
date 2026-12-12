// Invoked by Django's isolated live test server. No real owner credentials needed.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const base = process.argv[2]
const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'})
try {
  const context = await browser.newContext()
  const errors = []
  context.on('weberror', event => errors.push(event.error().message))
  context.on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('favicon.ico')) {
      errors.push([response.status(), response.url()])
    }
  })
  context.setDefaultTimeout(6000)
  const p = await context.newPage()
  const go = path => p.goto(base+'/owner/'+path)
  const fill = (name, text) => p.fill('#id_'+name, text)
  async function save(action) {
    await p.click('button[value="'+action+'"]')
    await p.waitForSelector('.success')
  }
  await go('login/')
  await fill('username', 'owner')
  await fill('password', readFileSync(0,'utf8').trim())
  await p.click('button.primary')
  await p.waitForSelector('h1')
  await go('projects/new/')
  await fill('name','Project specimen')
  await fill('highlight','Example for the isolated browser test')
  const [popup] = await Promise.all([p.waitForEvent('popup'),p.click('#add-tech')])
  await popup.fill('#id_name','Python')
  await popup.selectOption('#id_category',{label:'Programming Languages'})
  await popup.click('button[value="publish"]')
  await p.waitForSelector('#id_technologies input:checked')
  await p.fill('#search-tech','Pyt')
  await p.setInputFiles('#file','public/assets/projects/forge.webp')
  await p.waitForSelector('#selected:not([hidden])')
  await fill('alt','Punch-card machine')
  await p.setInputFiles('#extra','public/assets/projects/dataforge-relational.jpg')
  await p.waitForSelector('#id_gallery input:checked')
  await fill('description','Test overview')
  await save('save')
  const [tab] = await Promise.all([p.waitForEvent('popup'),p.click('a[href$="/preview/"]')])
  await tab.waitForSelector('.project-entry')
  assert.equal(await tab.textContent('.detail h1'),'Project specimen')
  await tab.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode()}))
  })
  await tab.close()
  await save('publish')
  await fill('name','Changed title')
  await p.setInputFiles('#file','public/assets/projects/sign.webp')
  await p.waitForFunction(()=>document.querySelector('#feedback').textContent.includes('sign.webp'))
  await save('save')
  await save('unpublish')
  await save('publish')
  await go('skills/new/')
  await p.selectOption('#id_technology',{label:'Python'})
  await fill('notes','Teaching example')
  await save('publish')
  const [preview] = await Promise.all([p.waitForEvent('popup'),p.click('a[href$="/preview/"]')])
  await preview.click('summary')
  assert.equal(await preview.textContent('details p'),'Teaching example')
  await preview.close()
  await go('media/')
  assert.equal(await p.locator('.library article').count(),3)
  await p.setViewportSize({width:390,height:844})
  await go('projects/')
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390)
  await p.click('.danger')
  await p.click('button[name="confirm"]')
  await p.waitForSelector('.archived')
  await p.click('form[action="/owner/logout/"] button')
  await p.waitForSelector('#id_username')
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
