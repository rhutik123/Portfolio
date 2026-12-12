import { catalog } from './catalog.js'

function el(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

function link(label, href) {
  const anchor = el('a', label)
  const url = new URL(href, location.origin)
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid destination')
  anchor.href = url
  return anchor
}

function artwork(media, className = 'print', lazy = true) {
  const frame = el('div', '', className)
  const missing = () => frame.replaceChildren(el('span', 'Illustration unavailable'))
  if (!media?.url) missing()
  else {
    const image = el('img')
    image.alt = media.alt || ''
    if (media.width && media.height) {
      image.width = media.width
      image.height = media.height
    }
    image.loading = lazy ? 'lazy' : 'eager'
    image.onerror = missing
    image.src = media.url
    frame.append(image)
  }
  return frame
}

export function skillGroup(group) {
  const row = el('div', '', 'skill-group')
  const items = el('div', '', 'technologies')
  row.append(el('h3', group.name), items)
  for (const skill of group.items) {
    const item = el('div', '', 'technology')
    if (skill.illustration) item.append(artwork(skill.illustration, 'icon'))
    if (skill.description || skill.notes || skill.code) {
      const disclosure = el('details')
      disclosure.append(el('summary', skill.name))
      for (const text of [skill.description, skill.notes]) {
        if (text) disclosure.append(el('p', text))
      }
      if (skill.code) {
        const pre = el('pre')
        pre.append(el('code', skill.code))
        disclosure.append(pre)
      }
      item.append(disclosure)
    } else item.append(el('span', skill.name))
    items.append(item)
  }
  return row
}

function projectHeading(project, tag) {
  const text = el('div', '', 'project-heading')
  text.append(el(tag, project.name), el('p', project.technologies.join(' · '), 'stack'), el('p', project.highlight))
  return text
}

export function projectEntry(project) {
  const anchor = link('', '/projects/' + encodeURIComponent(project.slug))
  anchor.target = '_blank'
  anchor.rel = 'noopener'
  anchor.className = 'project-entry'
  anchor.append(artwork(project.illustration), projectHeading(project, 'h3'), el('span', 'Opens in a new tab', 'sr-only'))
  return anchor
}

export function projectDetail(project) {
  const article = el('article', '', 'detail')
  const heading = el('div', '', 'detail-cover')
  heading.append(projectHeading(project, 'h1'), artwork(project.illustration, 'print', false))
  article.append(heading)
  for (const [title, body] of [
    ['Overview', project.summary], ['The problem', project.problem],
    ['Implementation', project.implementation], ['Technical decisions', project.decision],
    ['Architecture', project.architecture], ['Current status', project.status]
  ]) {
    if (body) article.append(el('h2', title), el('p', body))
  }
  if (project.features?.length) {
    const list = el('ul')
    list.append(...project.features.map(text => el('li', text)))
    article.append(el('h2', 'Features'), list)
  }
  for (const media of project.gallery || []) {
    const full = link('', media.url)
    full.append(artwork(media, 'capture'))
    article.append(full)
  }
  if (project.githubUrl) article.append(link('View repository ↗', project.githubUrl))
  if (project.demoUrl) article.append(link('Live demo ↗', project.demoUrl))
  return article
}

export async function loadView(container, read, render, empty) {
  container.setAttribute('aria-busy', 'true')
  container.replaceChildren(el('p', 'Loading…'))
  try {
    const result = await read()
    const items = Array.isArray(result) ? result : result ? [result] : []
    container.replaceChildren(...(items.length ? items.map(render) : [el('p', empty)]))
  } catch {
    const retry = el('button', 'Try again', 'primary')
    retry.onclick = () => loadView(container, read, render, empty)
    container.replaceChildren(el('p', 'This content could not be loaded.'), retry)
  } finally {
    container.setAttribute('aria-busy', 'false')
  }
}

export function mountCollections() {
  return Promise.all([
    loadView(document.querySelector('#skills-list'), catalog.skills, skillGroup, 'No skills published yet.'),
    loadView(document.querySelector('#project-list'), catalog.projects, projectEntry, 'No projects published yet.')
  ])
}

export function mountDetail(slug) {
  document.querySelector('.skip').href = '#project'
  document.querySelector('.skip').textContent = 'Skip to project'
  document.querySelector('.brand').href = '/#home'
  document.querySelector('#navigation').remove()
  document.querySelector('#menu').remove()
  document.querySelector('.mast').append(link('← Project archive', '/#work'))
  const main = document.querySelector('main')
  main.id = 'project'
  document.title = 'Project unavailable — Rhutik Bhoir'
  return loadView(main, () => catalog.project(slug), project => {
    document.title = project.name + ' — Rhutik Bhoir'
    document.querySelector('meta[name="description"]').content = project.highlight
    return projectDetail(project)
  }, 'This project is unavailable.')
}
