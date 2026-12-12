import { catalog } from './catalog.js'

import { el, link, skillGroup, projectEntry, projectDetail } from './renderers.js'
export { skillGroup, projectEntry, projectDetail }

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
