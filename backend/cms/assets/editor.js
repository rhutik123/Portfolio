const find = selector => document.querySelector(selector)
const form = find('#record')
if ((find('.success') || find('#added')) && 'BroadcastChannel' in window) {
  const changes = new BroadcastChannel('portfolio-updates')
  changes.postMessage('refresh')
  changes.close()
}
let dirty = !!form?.querySelector('.error')
let uploading = false
if (form) {
  form.addEventListener('input', () => { dirty = true })
  form.addEventListener('submit', event => {
    if (uploading) event.preventDefault()
    else dirty = false
  })
  window.addEventListener('beforeunload', event => {
    if (dirty || uploading) {
      event.preventDefault()
      event.returnValue = true
    }
  })
}

let moving
for (const row of document.querySelectorAll('tr[draggable]')) {
  row.ondragstart = event => {
    moving = row
    event.dataTransfer.setData('text/plain', row.dataset.id)
  }
  row.ondragover = event => {
    if (moving && moving.dataset.group === row.dataset.group) {
      event.preventDefault()
      row.classList.add('over')
    }
  }
  row.ondragleave = () => row.classList.remove('over')
  row.ondragend = () => { moving = null }
  row.ondrop = event => {
    event.preventDefault()
    row.classList.remove('over')
    if (!moving || moving === row || moving.dataset.group !== row.dataset.group) return
    const order = moving.querySelector('form')
    const target = document.createElement('input')
    target.type = 'hidden'
    target.name = 'target'
    target.value = row.dataset.id
    order.append(target)
    order.requestSubmit()
  }
}

function addChoice(name, id, text) {
  const list = find('#id_' + name)
  if (list.tagName === 'SELECT') {
    list.add(new Option(text, id, true, true))
  } else {
    const box = document.createElement('input')
    box.type = 'checkbox'
    box.name = name
    box.value = id
    box.checked = true
    const label = document.createElement('label')
    label.append(box, ' ' + text)
    list.append(label)
  }
  dirty = true
}

const search = find('#search-tech')
if (search) {
  const field = find('#id_technologies') ? 'technologies' : 'technology'
  search.oninput = () => {
    for (const item of document.querySelectorAll('#id_technologies label, #id_technology option')) {
      item.hidden = !item.textContent.toLowerCase().includes(search.value.toLowerCase())
    }
  }
  let popup
  find('#add-tech').onclick = event => {
    event.preventDefault()
    popup = window.open(event.currentTarget.href, '_blank')
    if (!popup) alert('Allow this site to open the technology editor in a new tab.')
  }
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== popup || !event.data?.tech) return
    addChoice(field, event.data.tech, event.data.label)
    search.value = ''
    search.oninput()
  })
}
const added = find('#added')
if (added && window.opener) {
  window.opener.postMessage({tech: added.dataset.id, label: added.textContent}, location.origin)
  window.close()
}

const art = find('#id_artwork')
if (art) {
  const preview = find('#selected')
  art.onchange = () => {
    preview.hidden = !art.value
    if (art.value) preview.src = '/owner/media/' + art.value + '/'
  }
  art.onchange()
}

function send(file, gallery) {
  const feedback = find(gallery ? '#extra-feedback' : '#feedback')
  if (!file || uploading) return
  if (file.size > 10 * 1024 * 1024) {
    feedback.textContent = 'Select a file under 10 MiB.'
    return
  }
  const progress = find('progress')
  feedback.before(progress)
  progress.hidden = false
  progress.value = 0
  uploading = true
  feedback.textContent = 'Uploading…'
  const body = new FormData()
  body.append('image', file)
  const xhr = new XMLHttpRequest()
  xhr.open('POST', '/owner/media/upload/')
  xhr.setRequestHeader('X-CSRFToken', form.elements.csrfmiddlewaretoken.value)
  xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest')
  xhr.responseType = 'json'
  xhr.timeout = 120000
  xhr.upload.onprogress = event => {
    if (event.lengthComputable) progress.value = 100 * event.loaded / event.total
  }
  xhr.onloadend = () => {
    uploading = false
    progress.hidden = true
    const result = xhr.response
    if (xhr.status !== 201 || !result?.id) {
      feedback.textContent = result?.error || 'Upload failed. Check your session and try again.'
      return
    }
    addChoice(gallery ? 'gallery' : 'artwork', result.id, result.label)
    if (!gallery) art.onchange()
    feedback.textContent = 'Uploaded ' + result.label + '. ' + result.warning
  }
  xhr.send(body)
}

for (const input of document.querySelectorAll('input[type=file]')) {
  const zone = input.closest('.drop')
  input.onchange = () => {
    send(input.files[0], input.id === 'extra')
    input.value = ''
  }
  zone.ondragover = event => { event.preventDefault(); zone.classList.add('over') }
  zone.ondragleave = () => zone.classList.remove('over')
  zone.ondrop = event => {
    event.preventDefault()
    zone.classList.remove('over')
    send(event.dataTransfer.files[0], input.id === 'extra')
  }
}
