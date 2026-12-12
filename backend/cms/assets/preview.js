import {skillGroup} from './renderers.js'
const data = JSON.parse(document.querySelector('#record').textContent)
document.querySelector('#surface').replaceChildren(skillGroup(data))
