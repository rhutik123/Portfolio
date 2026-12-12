import assert from 'node:assert/strict'

// Run against Django's built frontend with the isolated, published test catalog.
export async function checkRelease(browser, origin) {
  for (const width of [1440,390]) {
    const page = await browser.newPage({viewport:{width,height:850},hasTouch:width===390})
    const errors = []
    page.on('pageerror', error=>errors.push(error.message))
    page.on('console', msg=>{if(msg.type()==='error') errors.push(msg.text())})
    await page.addInitScript(()=>{
      window.shiftTotal = 0
      new PerformanceObserver(list=>{
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shiftTotal += entry.value
      }).observe({type:'layout-shift',buffered:true})
    })
    await page.goto(origin)
    await page.waitForSelector('.project-entry')
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForLoadState('networkidle')
    const report = await page.evaluate(()=>{
      const resources = performance.getEntriesByType('resource')
      const sum = entries=>entries.reduce((n,item)=>n+item.encodedBodySize,0)
      const nav = performance.getEntriesByType('navigation')[0]
      const luminance = token=>{
        const hex = getComputedStyle(document.documentElement).getPropertyValue('--'+token).trim()
        const [r,g,b] = hex.match(/\w\w/g).map(pair=>parseInt(pair,16)/255)
          .map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
        return .2126*r+.7152*g+.0722*b
      }
      const pairs = [['ink','bg'],['soft','panel'],['sage','forest'],['rust','paper'],['annotation','paper'],['forest','paper']]
      const contrast = pairs.map(pair=>{
        const [a,b] = pair.map(luminance).sort((a,b)=>a-b)
        return +((b+.05)/(a+.05)).toFixed(2)
      })
      return {loadMs:Math.round(nav.loadEventEnd),shift:window.shiftTotal,requests:resources.length+1,
        bytes:sum(resources)+nav.encodedBodySize,fonts:sum(resources.filter(r=>r.name.endsWith('.woff2'))),
        images:sum(resources.filter(r=>r.initiatorType==='img')),
        api:resources.filter(r=>new URL(r.name).pathname.startsWith('/api/')).length,contrast}
    })
    console.log(width,JSON.stringify(report))
    assert(report.shift < .1)
    assert.equal(report.api,2)
    assert(report.contrast.every(r=>r>=4.5))
    await page.keyboard.press('Tab')
    assert(await page.locator('.skip:focus-visible').count())
    await page.keyboard.press('Enter')
    await page.waitForURL('**/#about')
    if (width===390) {
      await page.tap('#menu')
      await page.tap('nav a[href="#interface"]')
      await page.tap('[data-stop="2"]')
      assert.equal(await page.textContent('#stage-name'),'Backend')
      const small = await page.evaluate(()=>[...document.querySelectorAll('button,a:not(.skip),summary')]
        .filter(el=>el.offsetWidth && (el.offsetWidth<24||el.offsetHeight<24)).map(el=>el.outerHTML.slice(0,75)))
      assert.deepEqual(small,[])
      // 640px window at 200% zoom has a 320 CSS pixel layout viewport.
      await page.setViewportSize({width:320,height:480})
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320)
    } else {
      const frames = await page.evaluate(async()=>{
        const times = []
        const start = document.querySelector('#approach').offsetTop
        for(let i=0;i<61;i++){
          times.push(await new Promise(requestAnimationFrame))
          scrollTo({top:start+i*14,behavior:'instant'})
        }
        const deltas = times.slice(1).map((t,i)=>t-times[i]).sort((a,b)=>a-b)
        return [deltas[29],deltas[56]].map(x=>Math.round(x*10)/10)
      })
      console.log('Printer frame interval ms, median and p95',frames)
      const periodic = await Promise.all(['projects','skills'].map(kind=>
        page.waitForResponse(origin+'/api/'+kind,{timeout:35000})))
      assert(periodic.every(r=>r.ok()))
      console.log('Visible tab refreshed both lists without focus or navigation')
    }
    assert.deepEqual(errors,[])
    await page.close()
  }
}
