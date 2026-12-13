import React from 'react'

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
      <path
        d="M-7 0 Q-12 14 0 25 Q10 30 11 19 L7 -1 Q2 -10 -7 0Z"
        fill="url(#orange)"
      />
      <circle cx="6" cy="25" r="10.5" fill="url(#orange)" />
      <path d="M6 18 q4 0 6 4" stroke="#ffdf94" fill="none" />
    </g>
  )
}
export function Courier() {
  return (
    <button
      type="button"
      className="traveler"
      aria-label="Wave to the courier"
      onClick={(event) => {
        const arm = event.currentTarget.querySelector('[data-arm=near]')
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
          arm.animate(
            [
              { rotate: '0deg' },
              { rotate: '115deg' },
              { rotate: '145deg' },
              { rotate: '100deg' },
              { rotate: '145deg' },
              { rotate: '0deg' },
            ],
            { duration: 1100, easing: 'ease-in-out' },
          )
      }}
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
              <g
                transform="translate(-46 -145) scale(.205)"
                clipPath="url(#visor)"
              >
                <image href="/courier.webp" width="480" height="694" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </button>
  )
}

export function bindCourier(element) {
  const part = (name) => element.querySelector('[data-' + name + ']')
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
    air,
    bend,
    bounce,
    grip = 0,
    reach = 0,
    look = 0,
  }) => {
    const dip =
      bend * 10 -
      bounce * 3 +
      Math.min(0, (feet[0].y + feet[1].y) / 2) * (1 - air)
    rig.setAttribute('transform', `scale(${facing} 1)`)
    body.setAttribute(
      'transform',
      `translate(0 ${dip}) rotate(${bend * 8 - air * 5} 0 -40)`,
    )
    head.setAttribute(
      'transform',
      `rotate(${air * 8 - bounce * 2 + look} 0 -80)`,
    )
    const swing = (feet[0].x - feet[1].x) * facing
    limbs.forEach(({ boot, leg, shin, arm }, i) => {
      const foot = feet[i],
        side = i === 0 ? 1 : -1
      const x = foot.x * facing,
        y = foot.y
      const hip = side * 12
      const knee = (hip + x) / 2 + 5 + Math.max(0, dip - y) * 0.42
      const line = `M${hip} ${dip - 39} L${knee} ${(dip + y) / 2 - 29} L${x - 4} ${y - 19}`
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
