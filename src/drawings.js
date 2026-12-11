// Small ink drawings are shared by the request route and the exploded project plates.
export function instrument(index) {
 const forms = [
  '<path d="m14 16 58-8 11 8-4 39-56 9-12-10z" fill="#657c69"/><path d="m14 16 58-8-3 40-58 6z" fill="#cdddc4"/><path d="m21 21 43-6-2 26-43 5z" fill="#385c49"/><path d="m25 34 8-1 4-7 4 11 5-7 12-2" fill="none" stroke="#bdedbd"/><path d="m39 60-2 7-12 3 1 4 36-5-1-4-12-1 3-7" fill="#a9b9a1"/>',
  '<path d="m9 39 48-13 29 14-46 16z" fill="#cad8bc"/><path d="m9 39 31 17 46-16-1 15-46 16L9 54z" fill="#79927c"/><path d="M20 39 16 12l4-2 5 27m40-7 2-23 4 1-1 26" fill="#cdddc4"/><path d="m49 56 6-2m4-1 6-2m4-1 6-2" stroke="#d2f9b9"/>',
  '<path d="m16 18 46-10 18 9-45 13z" fill="#d6dfc6"/><path d="m16 18 19 12v43L16 60z" fill="#77877a"/><path d="m35 30 45-13v43L35 73z" fill="#9fb59e"/><path d="m41 36 31-9m-31 17 31-9m-31 17 31-9m-31 18 15-4" stroke-width="3"/>',
  '<path d="M17 22v37c0 15 61 15 61-2V22" fill="#90ad96"/><ellipse cx="47" cy="22" rx="30" ry="12" fill="#d3e0c6"/><path d="M17 34c0 15 61 15 61-2M17 47c0 15 61 15 61-2" fill="none"/><path d="m24 40 5 2m-5 11 5 2" stroke="#dcf4c9"/>',
  '<path d="m9 32 57-17 20 13-13 34-51 9z" fill="#91ac96"/><path d="m9 32 55 9 22-13-31 29z" fill="#dae3cd"/><path d="m21 70 13-27m39 19L62 44" fill="none"/>'
 ]
 return '<svg viewBox="0 0 96 80" aria-hidden="true"><g stroke="#25372b" stroke-width="2" stroke-linejoin="round">'+forms[index]+'</g></svg>'
}
export function spools() {
 return '<svg viewBox="0 0 520 280" aria-hidden="true"><g fill="none" stroke="currentColor">'+Array.from({length:25},(_,i)=>'<path d="M-20 '+(200+i*2)+' C80 260 120 95 185 '+(85+i*2)+' S245 266 315 '+(163-i*3)+' S420 32 570 '+(95+i*3)+'"/>').join('')+'</g></svg>'
}
export function projectPlate(signs) {
 if(signs) return '<svg viewBox="0 0 480 300" aria-hidden="true"><g transform="rotate(9 245 142)"><path d="M228 140h14v145h-14z" fill="#a0a499" stroke="#222"/><path d="m235 24 99 166H135z" fill="#e36e4e" stroke="#232b23" stroke-width="5" stroke-linejoin="round"/><path d="m235 55 64 113H170z" fill="#e9e6d4"/><path d="M222 160q46-40 9-54l-11-8 16-12-23 2-4 22 10-6c22 18 18 30-9 56z" fill="#292c25"/></g><g fill="none" stroke="#a5c7be" stroke-width="2" stroke-dasharray="3 6"><path d="M70 94h91m147 54h86m-210 76-42 23H64"/></g></svg>'
 const sheets = [0,1,2].map(i=>'<g transform="translate('+(-i*5)+' '+(-i*32)+')"><path d="m99 176 174-65 102 48-175 74z" fill="'+['#688c77','#9dbba2','#dde5cc'][i]+'" stroke="#26382b" stroke-width="3"/><g fill="none" stroke="#56785e"><path d="m121 176 81 39 146-59M144 164l80 39m-55-49 80 38m-54-47 79 36m-55-46 78 36m-57-45 78 36M149 190l148-57m-128 68 151-60"/></g></g>').join('')
 return '<svg viewBox="0 0 480 300" aria-hidden="true"><g fill="none" stroke="#91aa91" stroke-dasharray="4 6"><ellipse cx="244" cy="174" rx="181" ry="57" transform="rotate(-13 244 174)"/><path d="M90 109v109m275-133v110"/></g>'+sheets+'</svg>'
}

