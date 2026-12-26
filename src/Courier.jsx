import React, { useRef } from 'react'

// The original visor is a texture. Each other part has its own joint in
// a 100-unit coordinate system with the ground at y=0.
function Boot({ side }) {
  return (
    <g data-boot={side}>
      <path
        d="M-14 -4 Q-16 -20 -10 -23 L3 -23 L6 -16 Q16 -14 16 -4 Q16 -1 11 -1 H-10 Q-14 -1 -14 -4Z"
        fill="url(#orange)"
      />
      <path d="M-13 -19 Q-4 -16 5 -19 M-13 -5 H15" fill="none" />
      <path d="M4 -12 Q7 -13 10 -10" stroke="#ffdc91" fill="none" />
    </g>
  )
}
function Arm({ side }) {
  return (
    <g data-arm={side}>
      <g>
        <path
          d="M-7 0 Q-12 14 0 25 Q10 30 11 19 L7 -1 Q2 -10 -7 0Z"
          fill="url(#orange)"
        />
        <circle cx="6" cy="25" r="10.5" fill="url(#orange)" />
        <path d="M6 18 q4 0 6 4" stroke="#ffdf94" fill="none" />
      </g>
    </g>
  )
}

// Animate inside the walking joints so the camera can keep posing the courier.
function gesture(button, index) {
  const play = (selector, frames, duration = 900, easing = 'ease-in-out') =>
    button.querySelector(selector).animate(frames, {
      duration,
      easing,
    })
  const turn = (side, angles, duration) =>
    play(
      `[data-arm="${side}"] > g`,
      angles.map((a) => ({ transform: `rotate(${a}deg)` })),
      duration,
    )
  const tilt = (angles, duration) =>
    play(
      '[data-tilt]',
      angles.map((a) => ({
        transform: `translateY(-80px) rotate(${a}deg) translateY(80px)`,
      })),
      duration,
    )
  const pop = (symbol) =>
    play(
      symbol,
      [
        { opacity: 0, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'translateY(-3px)', offset: 0.3 },
        { opacity: 1, transform: 'translateY(-6px)', offset: 0.72 },
        { opacity: 0, transform: 'translateY(-14px)' },
      ],
      1050,
    )
  switch (index) {
    case 0:
      return [turn('near', [0, 115, 145, 100, 145, 0])]
    case 1:
      return [
        play(
          '[data-rig]',
          [
            { translate: '0 0', easing: 'ease-out' },
            { translate: '0 -13px', easing: 'ease-in', offset: 0.5 },
            { translate: '0 0' },
          ],
          600,
          'linear',
        ),
        turn('near', [0, 114, 90, 0], 600),
        turn('far', [0, -115, -90, 0], 600),
      ]
    case 2:
      return [tilt([0, -16, -16, 6, 0]), pop('[data-question]')]
    case 3:
      return [
        tilt([0, 15, 0, 10, 0]),
        turn('near', [0, -53, -53, 0]),
        pop('[data-heart]'),
      ]
    case 4: // Stretch both arms up, then relax.
      return [
        turn('near', [0, 55, 148, 148, 65, 0], 1650),
        turn('far', [0, -55, -148, -148, -65, 0], 1650),
        tilt([0, -4, -10, -10, 2, 0], 1650),
      ]
    case 5: // Look down and tap the envelope on the chest.
      return [
        tilt([0, 12, 16, 12, 16, 0], 1400),
        turn('near', [0, -53, -78, -56, -78, -55, 0], 1400),
      ]
    case 6: // A sleepy nod and a quick wake-up.
      return [
        play('[data-tilt]', [
          { transform: 'translateY(0)' },
          { transform: 'translateY(5px) rotate(3deg)', offset: 0.42 },
          { transform: 'translateY(6px) rotate(3deg)', offset: 0.7 },
          { transform: 'translateY(-3px)', offset: 0.84 },
          { transform: 'translateY(0)' },
        ], 1900),
        pop('[data-sleep]'),
      ]
  }
}

// Use only upper-body gestures while waiting. The hop stays tap-only.
export function bindIdleGestures(button) {
  const sequence = [0, 5, 2, 4, 3, 6]
  let timer, next = 0, waiting = false, animations = []
  function play() {
    if (!document.hidden && !button.inert && !document.querySelector('dialog[open]')) {
      animations = gesture(button, sequence[next])
      next = (next + 1) % sequence.length
    }
    timer = setTimeout(play, 7000)
  }
  function stop() {
    clearTimeout(timer)
    animations.forEach((animation) => animation.cancel())
    animations = []
    waiting = false
  }
  function update(ready) {
    if (ready === waiting) return
    if (!ready) return stop()
    waiting = true
    timer = setTimeout(play, 3800)
  }
  function onTap() {
    const resume = waiting
    stop()
    update(resume)
  }
  button.addEventListener('click', onTap)
  return {
    update,
    dispose() {
      stop()
      button.removeEventListener('click', onTap)
    },
  }
}

export function Courier() {
  const next = useRef(0)
  const playing = useRef([])
  function respond(event) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    playing.current.forEach((animation) => animation.cancel())
    const button = event.currentTarget
    playing.current = gesture(button, next.current)
    if (next.current === 1) {
      playing.current[0].onfinish = () => button.dispatchEvent(new Event('courier-land'))
    }
    next.current = (next.current + 1) % 4
  }
  return (
    <button
      type="button"
      className="traveler"
      aria-label="Say hello to the courier"
      onClick={respond}
    >
      <svg
        viewBox="-50 -145 100 145"
        stroke="#100c2b"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <linearGradient id="orange" x1="0" x2=".4" y2="1">
            <stop stopColor="#ffbb2b" />
            <stop offset=".53" stopColor="#ff8400" />
            <stop offset="1" stopColor="#cb4204" />
          </linearGradient>
          <clipPath id="visor">
            <path d="M6 159 Q-1 133 86 76 L100 55 Q120 8 212 2 Q278 -6 301 39 Q412 28 435 179 Q452 249 389 277 Q288 304 121 319 Q3 321 6 159Z" />
          </clipPath>
        </defs>
        <g data-rig="">
          {['far', 'near'].map((side) => (
            <g key={side}>
              <path data-leg={side} fill="none" strokeWidth="17" />
              <path
                data-shin={side}
                fill="none"
                stroke={side === 'far' ? '#e86100' : '#ff920c'}
                strokeWidth="12"
              />
              <Boot side={side} />
            </g>
          ))}
          <g data-body="">
            <Arm side="far" />
            <rect
              x="-14"
              y="-93"
              width="28"
              height="17"
              rx="6"
              fill="#543165"
            />
            <rect
              x="-29"
              y="-82"
              width="59"
              height="48"
              rx="12"
              fill="url(#orange)"
            />
            <rect
              x="-13"
              y="-73"
              width="39"
              height="33"
              rx="7"
              fill="#8773d1"
            />
            <rect x="-9" y="-66" width="31" height="22" rx="2" fill="#fff1ce" />
            <path d="M-8 -65 L6 -54 L21 -65" fill="none" />
            <Arm side="near" />
            <g data-head="">
              <g data-tilt="">
                <g
                  transform="translate(-46 -145) scale(.205)"
                  clipPath="url(#visor)"
                >
                  <image href="/courier.webp" width="480" height="694" />
                </g>
              </g>
            </g>
          </g>
        </g>
        <g pointerEvents="none">
          <path
            data-heart=""
            opacity="0"
            fill="#ff604c"
            d="M35 -140C31 -144 17 -152 23 -160Q28 -166 35 -159Q42 -166 47 -160C53 -152 39 -144 35 -140Z"
          />
          <g data-sleep="" opacity="0" fill="none">
            <path d="M22 -149h10l-10 10h10 M36 -166h14l-14 14h14"
              strokeWidth="7" />
            <path d="M22 -149h10l-10 10h10 M36 -166h14l-14 14h14"
              stroke="#fff1ce" strokeWidth="3" />
          </g>
          <g data-question="" opacity="0" fill="none" strokeWidth="9">
            <path
              id="courier-question"
              d="M29 -158C29 -171 50 -169 45 -158Q44 -155 37 -151V-149M37 -141v.4"
            />
            <use href="#courier-question" stroke="#ffcf57" strokeWidth="5" />
          </g>
        </g>
      </svg>
    </button>
  )
}

export function bindCourier(element) {
  const part = (name) => element.querySelector('[data-' + name + ']')
  let lastFacing, turn, lastSwing
  const sprite = element.querySelector('svg')
  const rig = part('rig'),
    body = part('body'),
    head = part('head')
  const limbs = ['far', 'near'].map((side) => {
    const joint = (name) =>
      element.querySelector('[data-' + name + '="' + side + '"]')
    return {
      boot: joint('boot'),
      leg: joint('leg'),
      shin: joint('shin'),
      arm: joint('arm'),
    }
  })
  return ({
    feet,
    facing,
    armSwing,
    supportY,
    lean = 0,
    air,
    bend,
    bounce,
    grip = 0,
    reach = 0,
    look = 0,
  }, elapsed = 16) => {
    const dip =
      bend * 10 -
      bounce * 3 +
      (supportY ?? Math.min(0, (feet[0].y + feet[1].y) / 2) * (1 - air))
    if (lastFacing && lastFacing !== facing) {
      turn?.cancel()
      turn = sprite.animate(
        [{ scale: '0.76 1.02' }, { scale: '1 1' }],
        { duration: 145, easing: 'ease-out' },
      )
    }
    lastFacing = facing
    rig.setAttribute('transform', `scale(${facing} 1)`)
    body.setAttribute(
      'transform',
      `translate(0 ${dip}) rotate(${lean + bend * 8 - air * 5} 0 -40)`,
    )
    head.setAttribute(
      'transform',
      `rotate(${air * 8 - lean * 0.72 - bounce + look} 0 -80)`,
    )
    const target = armSwing ?? (feet[0].x - feet[1].x) * facing
    // Avoid a one-frame arm reversal when a fast swipe skips stair treads.
    const swing = armSwing == null || lastSwing == null ? target
      : lastSwing + (target - lastSwing) * (1 - Math.exp(-elapsed / 38))
    lastSwing = swing
    limbs.forEach(({ boot, leg, shin, arm }, i) => {
      const foot = feet[i],
        side = i === 0 ? 1 : -1
      const x = foot.x * facing,
        y = foot.y
      const hip = side * 12
      // Follow the ankle as the boot rolls, flexing the knee on lift.
      const roll = foot.angle * Math.PI / 180
      const ankleX = x - 4 * Math.cos(roll) + 19 * Math.sin(roll)
      const ankleY = y - 4 * Math.sin(roll) - 19 * Math.cos(roll)
      const flex = Math.max(0, Math.min(1, (dip - y) / 22))
      const knee = (hip + ankleX) / 2 + 7 + 9 * flex
      const line = `M${hip} ${dip - 39} L${knee} ${(dip - 39 + ankleY) / 2 - flex * 4} L${ankleX} ${ankleY}`
      leg.setAttribute('d', line)
      shin.setAttribute('d', line)
      boot.setAttribute(
        'transform',
        `translate(${x} ${y}) rotate(${foot.angle})`,
      )
      const swingAngle = side * (swing * 0.72 - air * 111) + bend * 21
      const angle =
        i === 0 ? swingAngle + (-76 - swingAngle) * reach : swingAngle
      arm.setAttribute(
        'transform',
        `translate(${side * 25} -69) rotate(${angle * (1 - grip) - side * grip * 123})`,
      )
    })
  }
}
