import {projectEntry, projectDetail, skillGroup} from './renderers.js'
const data = JSON.parse(document.querySelector('#record').textContent)
const surface = document.querySelector('#surface')
if (surface.dataset.kind === 'projects') {
  const entry = projectEntry(data)
  entry.href = '#detail'
  entry.removeAttribute('target')
  entry.querySelector('.sr-only').textContent = 'Preview details'
  surface.append(entry)
  document.querySelector('#detail').append(projectDetail(data))
} else {
  surface.append(skillGroup(data))
}
