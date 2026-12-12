import { el, link, skillGroup, projectEntry, projectDetail } from './renderers.js'

const views = new WeakMap()

async function readPublic(path, signal, detail = false) {
  const response = await fetch('/api/' + path, {
    cache: 'no-store', credentials: 'omit',
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)])
  })
  if (detail && response.status === 404) return null
  if (!response.ok) throw new Error('Content unavailable')
  return response.json()
}

function swap(container, nodes) {
  const open = new Set([...container.querySelectorAll('details[open]')].map(d => d.parentElement.dataset.skill))
  const focused = container.contains(document.activeElement) ? document.activeElement : null
  const skill = focused?.closest('[data-skill]')?.dataset.skill
  container.replaceChildren(...nodes)
  for (const details of container.querySelectorAll('details')) {
    if (open.has(details.parentElement.dataset.skill)) details.open = true
  }
  if (focused) {
    const next = [...container.querySelectorAll('a,summary')].find(node =>
      skill ? node.closest('[data-skill]')?.dataset.skill === skill : node.href && node.href === focused.href)
    next?.focus({preventScroll: true})
  }
}

export async function loadView(container, read, render, empty) {
  const previous = views.get(container)
  previous?.controller.abort()
  const state = {controller: new AbortController(), snapshot: previous?.snapshot}
  views.set(container, state)
  container.setAttribute('aria-busy', 'true')
  if (!previous && !container.querySelector('noscript,.detail')) container.replaceChildren(el('p', 'Loading…'))
  try {
    const result = await read(state.controller.signal)
    if (state.controller.signal.aborted) return
    const snapshot = JSON.stringify(result)
    if (state.snapshot === snapshot) return
    const items = Array.isArray(result) ? result : result ? [result] : []
    swap(container, items.length ? items.map(render) : [el('p', empty)])
    state.snapshot = snapshot
  } catch {
    if (state.controller.signal.aborted) return
    state.snapshot = undefined
    const retry = el('button', 'Try again', 'primary')
    retry.onclick = () => loadView(container, read, render, empty)
    container.replaceChildren(el('p', 'This content could not be loaded.'), retry)
  } finally {
    if (views.get(container) === state) container.setAttribute('aria-busy', 'false')
  }
}

function watch(refresh) {
  const events = new AbortController()
  const options = {signal: events.signal}
  const channel = 'BroadcastChannel' in window ? new BroadcastChannel('portfolio-updates') : null
  let pending
  function schedule() {
    clearTimeout(pending)
    if (!document.hidden) pending = setTimeout(refresh, 80)
  }
  if (channel) channel.onmessage = schedule
  document.addEventListener('visibilitychange', schedule, options)
  window.addEventListener('focus', schedule, options)
  window.addEventListener('online', schedule, options)
  window.addEventListener('pageshow', event => { if (event.persisted) schedule() }, options)
  const interval = setInterval(schedule, 30000)
  if (import.meta.hot) import.meta.hot.dispose(() => {
    events.abort()
    channel?.close()
    clearInterval(interval)
    clearTimeout(pending)
  })
  return refresh()
}

export function mountCollections() {
  return watch(() => Promise.all([
    loadView(document.querySelector('#skills-list'), signal => readPublic('skills', signal),
      skillGroup, 'No skills published yet.'),
    loadView(document.querySelector('#project-list'), signal => readPublic('projects', signal),
      projectEntry, 'No projects published yet.')
  ]))
}

export function mountDetail(slug) {
  const main = document.querySelector('main')
  const initial = document.querySelector('#initial-project')
  let embedded = initial ? JSON.parse(initial.textContent) : undefined
  initial?.remove()
  if (main.hasAttribute('data-preview')) {
    main.replaceChildren(projectDetail(embedded))
    return
  }
  if (!initial) {
    // Vite development uses the home shell. Django serves a dedicated shell.
    document.querySelector('.skip').href = '#project'
    document.querySelector('.skip').textContent = 'Skip to project'
    document.querySelector('.brand').href = '/#home'
    document.querySelector('#navigation').remove()
    document.querySelector('#menu').remove()
    document.querySelector('.mast').append(link('← Project archive', '/#work'))
    main.id = 'project'
  }
  async function read(signal) {
    const data = embedded !== undefined ? embedded : await readPublic('projects/' + slug, signal, true)
    embedded = undefined
    if (signal.aborted) return
    if (data && data.slug !== slug) {
      slug = data.slug
      history.replaceState(null, '', '/projects/' + encodeURIComponent(slug))
    }
    document.title = data?.title || 'Project unavailable — Rhutik Bhoir'
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.content = data?.description || ''
    const tags = {title:data?.title, description:data?.description, url:location.href,
      image:data?.illustration && new URL(data.illustration.url,location.origin).href,
      'image:alt':data?.illustration?.alt}
    for (const [key,value] of Object.entries(tags)) {
      const tag = document.querySelector('meta[property="og:' + key + '"]')
      if (tag) tag.content = data ? value || '' : ''
    }
    const canonical = document.querySelector('link[rel=canonical]')
    if (canonical) canonical.href = location.origin + location.pathname
    return data
  }
  return watch(() => loadView(main, read, projectDetail, 'This project is unavailable.'))
}
