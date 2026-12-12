export function el(tag, text, className) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  return node
}

export function link(label, href) {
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
    if (media.srcset) {
      image.sizes = className === 'icon' ? '48px' : className === 'capture'
        ? 'min(100vw, 1280px)' : '(max-width: 760px) 90vw, min(42vw, 550px)'
      image.srcset = media.srcset
    }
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
    item.dataset.skill = skill.slug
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
  const title = projectHeading(project, 'h1')
  title.prepend(el('span','Project archive  /  Case study','rubric'))
  heading.append(title, artwork(project.illustration, 'print', false))
  article.append(heading)
  const story = (title,content) => {
    const row = el('section','','story')
    row.append(el('h2',title),content)
    article.append(row)
  }
  for (const [title, body] of [
    ['Overview', project.summary], ['The problem', project.problem],
    ['Implementation', project.implementation], ['Technical decisions', project.decision],
    ['Architecture', project.architecture]
  ]) {
    if (body) story(title, el('p', body))
  }
  if (project.features?.length) {
    const list = el('ul')
    list.append(...project.features.map(text => el('li', text)))
    story('Features', list)
  }
  const gallery = el('div','','screens')
  for (const media of project.gallery || []) {
    const full = link('', media.url)
    full.append(artwork(media, 'capture'))
    gallery.append(full)
  }
  if (gallery.childElementCount) story('Screenshots',gallery)
  const links = el('div','','destinations')
  if (project.githubUrl) links.append(link('GitHub ↗', project.githubUrl))
  if (project.demoUrl) links.append(link('Live demo ↗', project.demoUrl))
  if (links.childElementCount) story('Links',links)
  return article
}
