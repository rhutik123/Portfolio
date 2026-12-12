import { notes } from './content.js'

const number = n => String(n).padStart(2,'0')

// The temporary leaf is visual only. Buttons and live text stay on the fixed page.
function face(page, side) {
  const copy = page.cloneNode(true)
  copy.classList.add('leaf-face', side)
  copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'))
  copy.querySelectorAll('[aria-live]').forEach(node => node.removeAttribute('aria-live'))
  copy.querySelector('.pager')?.remove()
  return copy
}

export function installNotebook(cleanup) {
  const book = document.querySelector('.journal-book')
  const right = book.querySelector('.book-right')
  const left = book.querySelector('.book-left')
  const mobile = matchMedia('(max-width:760px)')
  let index = 0
  let cancelTurn = () => {}

  function write() {
    const [topic,title,body,annotation,art] = notes[index]
    right.querySelector('#note-content').innerHTML =
      `<small>${topic}</small><h3>${title}</h3><p>${body}</p>`
    left.querySelector('img').src = '/assets/notebook/' + art + '.webp'
    left.querySelector('.hand').textContent = annotation + ' ↗'
    right.querySelector('#note-count').textContent = number(index+1) + ' / ' + number(notes.length)
  }

  function turn(direction) {
    cancelTurn()
    index = (index + direction + notes.length) % notes.length
    if (document.documentElement.dataset.paused === 'true') return write()
    const compact = mobile.matches
    const forward = direction > 0
    const leaf = document.createElement('div')
    leaf.className = 'turning-leaf'
    leaf.inert = true
    leaf.setAttribute('aria-hidden','true')
    const front = forward && face(right,'front')
    const back = !forward && !compact && face(left,'back')
    write()
    leaf.append(front || face(right,'front'))
    if (!compact) leaf.append(back || face(left,'back'))
    book.append(leaf)
    const angle = compact ? -92 : -180
    const frames = [
      {transform:'rotateY(0deg)', boxShadow:'0 0 0 #16281800', opacity:1},
      {transform:'rotateY(' + angle*.46 + 'deg) rotateZ(-1.8deg) translateZ(9px)',
        boxShadow:'14px 10px 22px #16281838',opacity:1,offset:.48},
      {transform:'rotateY(' + angle + 'deg)', boxShadow:'0 0 0 #16281800', opacity: compact ? 0 : 1},
    ]
    const animation = leaf.animate(frames, {
      duration: parseFloat(getComputedStyle(book).getPropertyValue('--turn')),
      easing:'cubic-bezier(.36,.08,.22,1)', direction:forward?'normal':'reverse'
    })
    cancelTurn = () => {
      animation.cancel()
      leaf.remove()
    }
    animation.onfinish = cancelTurn
  }
  book.querySelector('#note-next').onclick = () => turn(1)
  book.querySelector('#note-prev').onclick = () => turn(-1)
  const stop = () => cancelTurn()
  mobile.addEventListener('change',stop)
  document.addEventListener('motionpause', stop)
  cleanup.push(()=>{
    stop()
    document.removeEventListener('motionpause', stop)
    mobile.removeEventListener('change',stop)
  })
  write()
}
