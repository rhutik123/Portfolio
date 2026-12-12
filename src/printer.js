import { processSteps } from './content.js'

const clamp = value => Math.max(0, Math.min(1, value))
const pad = number => String(number).padStart(2, '0')

// Each quarter holds one page at rest. The middle of each boundary moves paper.
export function feedPosition(progress) {
  const stage = progress * processSteps.length - .5
  const start = Math.floor(stage)
  const t = clamp((stage - start - .28) / .44)
  return Math.max(0, Math.min(processSteps.length - 1, start + t * t * (3 - 2 * t)))
}

export function printerMarkup() {
  return `<section id="approach" class="spread process">
    <div class="press">
      <div class="press-layout">
        <div class="press-title">
          <span class="rubric">06 / Process</span>
          <h2>How I <em>build.</em></h2>
          <img class="process-reader" alt="Mechanical paper tape reader" width="370" height="370"
            loading="lazy" src="/assets/printer/reader.webp">
        </div>
        <div class="printer">
          <div class="roller" aria-hidden="true"></div>
          <div id="step-content" class="paper-strip">
            ${processSteps.map(([title,body],i)=>`
              <article class="receipt" style="--page:${i}">
                <div class="stamp">Pass ${pad(i+1)}</div>
                <h3>${title}</h3>
                <p>${body}</p>
                <div class="feed-track" aria-hidden="true">${processSteps.map((_,j)=>
                  `<i class="${j<=i?'printed':''}"></i>`).join('')}</div>
              </article>`).join('')}
          </div>
          <div class="roller" aria-hidden="true"></div>
          <div class="pager" role="group" aria-label="Build steps">
            <button id="step-prev" aria-label="Previous build step">←</button>
            <output id="step-count" aria-live="off"></output>
            <button id="step-next" aria-label="Next build step">→</button>
          </div>
          <span class="sr-only" id="step-announcement" aria-live="polite"></span>
        </div>
      </div>
    </div>
  </section>`
}

export function installPrinter(signal, refresh) {
  const section = document.querySelector('#approach')
  const press = section.querySelector('.press')
  const layout = section.querySelector('.press-layout')
  const receipts = [...press.querySelectorAll('.receipt')]
  const counter = press.querySelector('#step-count')
  const announcement = press.querySelector('#step-announcement')
  const total = receipts.length
  let selected = -1
  let position = 0
  let manual = false
  let paused = true
  let frame
  let targetStep = 0

  function show(value) {
    position = value
    press.style.setProperty('--feed', value.toFixed(4))
    const index = Math.round(value)
    if (index === selected) return
    selected = index
    receipts.forEach((item,i)=>item.setAttribute('aria-hidden', String(i !== index)))
    counter.textContent = pad(index+1) + ' / ' + pad(total)
  }

  // Pin only when the complete machine fits below the sticky masthead.
  function fit() {
    section.classList.toggle('guided', !paused && innerHeight >= 640 &&
      layout.offsetHeight + 148 <= innerHeight)
    refresh()
  }

  function choose(delta) {
    cancelAnimationFrame(frame)
    manual = true
    const target = (targetStep + delta + total) % total
    targetStep = target
    announcement.textContent = processSteps[target].join('. ')
    if (paused || Math.abs(target-position) > 1.5) return show(target)
    const from = position
    const start = performance.now()
    function advance(now) {
      const t = clamp((now-start)/340)
      show(from + (target-from) * t * t * (3-2*t))
      if (t < 1) frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
  }

  press.querySelector('#step-prev').addEventListener('click',()=>choose(-1),{signal})
  press.querySelector('#step-next').addEventListener('click',()=>choose(1),{signal})
  const observer = new ResizeObserver(fit)
  observer.observe(layout)
  window.addEventListener('resize',fit,{signal})
  signal.addEventListener('abort',()=>{
    observer.disconnect()
    cancelAnimationFrame(frame)
  })
  show(0)
  return {
    setPaused(value) {
      paused = value
      cancelAnimationFrame(frame)
      show(selected)
      targetStep = selected
      manual = false
      fit()
    },
    leave() {
      manual = false
      cancelAnimationFrame(frame)
      show(selected)
      targetStep = selected
    },
    draw(box, height) {
      if (paused || manual || !section.classList.contains('guided')) return
      show(feedPosition(clamp(-box.top / Math.max(1, box.height - height))))
      targetStep = selected
    }
  }
}
