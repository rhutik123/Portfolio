import { treadCount } from './stride'
import React from 'react'

// Each flight uses the same endpoints as the courier. Landings and rails
// therefore stay connected as the workshop and platform change size.
function Flight({ from: [x, y], to: [endX, endY] }) {
  const dx = endX - x
  const dy = endY - y
  const count = treadCount(dx, dy)
  const edge = Array.from(
    { length: count },
    (_, i) =>
      ' H' + (x + (dx * (i + 1)) / count) + ' V' + (y + (dy * (i + 1)) / count),
  ).join('')
  const posts = Math.max(1, Math.round(Math.abs(dx) / 45))
  return (
    <g stroke="#072831" strokeWidth="3" strokeLinejoin="round">
      <path
        d={'M' + x + ' ' + y + edge + ' v24 L' + x + ' ' + (y + 24) + ' Z'}
        fill="#1b7070"
      />
      <path
        d={'M' + x + ' ' + y + edge}
        fill="none"
        stroke="#9dd4ba"
        strokeWidth="5"
      />
      {Array.from({ length: posts + 1 }, (_, i) => {
        const t = i / posts
        return (
          <path key={i} d={'M' + (x + t * dx) + ' ' + (y + t * dy) + ' v-41'} />
        )
      })}
      <path
        d={'M' + x + ' ' + (y - 41) + ' l' + dx + ' ' + dy}
        strokeWidth="7"
      />
      <path
        d={'M' + x + ' ' + (y - 42) + ' l' + dx + ' ' + dy}
        stroke="#ffc666"
      />
    </g>
  )
}

export function Architecture({ city }) {
  if (!city) return null
  const { liftX, liftWidth, deck, platform, exit } = city
  const corner = city.roofs[1][2]
  const top = city.roofs[0][1]
  const bays = Math.ceil((exit - liftX) / 220)
  const span = (exit - liftX) / bays
  return (
    <>
      <div
        className="lift"
        aria-hidden="true"
        style={{
          left: liftX - liftWidth / 2,
          top: deck,
          width: liftWidth,
          height: platform - deck,
        }}
      >
        <div className="lift-car" />
      </div>
      <svg
        className="architecture"
        aria-hidden="true"
        width={city.width}
        height={city.height}
      >
        <defs>
          <pattern
            id="windows"
            width="144"
            height="135"
            patternUnits="userSpaceOnUse"
          >
            <rect width="144" height="135" fill="#13565c" />
            <path d="M0 4H144" stroke="#0f484e" strokeWidth="6" />
            <rect x="47" y="32" width="49" height="70" fill="#0a343b" rx="3" />
            <path d="M52 37h17v36H52zM74 37h17v36H74z" fill="#ffca68" />
            <path d="M41 102h61" stroke="#5ba997" strokeWidth="6" />
          </pattern>
        </defs>
        <rect
          x={corner}
          y={top - 55}
          width={city.stairWidth}
          height={deck - top + 55}
          fill="#0c3c42"
          stroke="#072831"
          strokeWidth="6"
        />
        {city.flights
          .filter(([a, b]) => a[1] === b[1] && a[0] === corner)
          .map(([[x, y]]) => (
            <g
              key={y}
              transform={`translate(${x + city.stairWidth * 0.5} ${y + 20})`}
            >
              <rect
                x="-36"
                y="0"
                width="72"
                height="80"
                fill="#092d35"
                stroke="#072831"
                strokeWidth="5"
              />
              <path
                d="M-30 6 h26v28h-26z M4 6h26v28H4z M-30 40h26v29h-26z M4 40h26v29H4z"
                fill="#ed9970"
              />
            </g>
          ))}
        <g transform={`translate(${city.cableStart} ${top})`}>
          {[0, city.cableEnd - city.cableStart].map((x) => (
            <g
              key={x}
              transform={`translate(${x} 0)`}
              stroke="#072831"
              strokeWidth="4"
            >
              <rect
                x="-7"
                y={-city.rise - 14}
                width="14"
                height={city.rise + 14}
                fill="#23807c"
              />
              <rect x="-15" y="-25" width="30" height="25" fill="#155f62" />
              <circle cy={-city.rise} r="10" fill="#ffa630" />
            </g>
          ))}
          <path
            d={`M0 ${-city.rise} q${(city.cableEnd - city.cableStart) / 2} 72 ${city.cableEnd - city.cableStart} 0`}
            stroke="#072831"
            strokeWidth="6"
            fill="none"
          />
          <g className="pulley" stroke="#072831" strokeWidth="4" fill="#ffad32">
            <rect x="-18" y="-12" width="36" height="23" rx="7" />
            <circle cx="-8" r="4" />
            <circle cx="8" r="4" />
            <path
              className="sling"
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </g>
        {city.roofs.map(([left, top, right, bottom], i) => (
          <g key={i}>
            <rect
              x={left}
              y={top}
              width={right - left}
              height={bottom - top}
              fill="url(#windows)"
            />
            <rect
              x={left}
              y={top}
              width={right - left}
              height={bottom - top}
              fill="#082932"
              opacity={i === 3 ? 0.67 : 0.26}
            />
            <rect
              x={left}
              y={top}
              width={right - left}
              height="24"
              fill="#76bba4"
              stroke="#082b34"
              strokeWidth="5"
            />
            <path
              d={'M' + left + ' ' + (top + 28) + ' H' + right}
              stroke="#0c3e44"
              strokeWidth="8"
            />
          </g>
        ))}
        <g
          transform={`translate(${liftX} ${platform})`}
          stroke="#072831"
          strokeWidth="4"
        >
          <path
            d={`M0 -13H${exit - liftX}`}
            stroke="#0f494f"
            strokeWidth="16"
          />
          <path d={`M0 -20H${exit - liftX}`} stroke="#81c2aa" />
          {[1.25, 3.25].map((offset, index) => {
            const w = (exit - city.stationX) / (city.bridgeSpan || 5.2)
            const h = Math.min(410, w * 0.56)
            return (
              <g
                key={offset}
                transform={`translate(${city.stationX - liftX + offset * w} 0)`}
              >
                <rect
                  x={-w * 0.16}
                  y="22"
                  width={w}
                  height="435"
                  fill="#0c3a41"
                  stroke="none"
                />
                {Array.from({ length: 27 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${(((i * 127) % 600) / 1000) * w} ${46 + ((i * 47) % 345)}h${w * 0.07}`}
                    stroke={i % 3 ? '#155e62' : '#499e91'}
                    strokeWidth="3"
                  />
                ))}
                <g transform={`scale(${w * 0.001} ${h * 0.001})`}>
                  <path
                    d="M-140 0 70-940Q360 460 650-940L870 0"
                    fill="none"
                    stroke="#298681"
                    strokeWidth="11"
                  />
                  {[70, 650].map((x) => (
                    <g key={x} transform={`translate(${x} 0)`}>
                      <path
                        d="M-20 0V-957H20V0"
                        fill="#186b6c"
                        strokeWidth="7"
                      />
                      <path d="M-30-905H30M-30-832H30" strokeWidth="19" />
                      <circle
                        className="bulb"
                        r="10"
                        cy="-967"
                        fill="#ffb25b"
                      />
                    </g>
                  ))}
                  {Array.from({ length: 13 }, (_, i) => {
                    const t = (i + 1) / 14
                    return (
                      <path
                        key={i}
                        d={`M${70 + t * 580} 0V${-940 + 2800 * t * (1 - t)}`}
                        stroke="#38948a"
                        strokeWidth="4"
                      />
                    )
                  })}
                </g>
              </g>
            )
          })}
          {Array.from({ length: bays }, (_, i) => (
            <g key={i} transform={`translate(${span * i} 0)`}>
              {i > 0 && i % 2 === 1 && (
                <g transform={`scale(${city.lampScale})`}>
                  <path
                    d="M0 0V-218q0 -18 18 -18h34"
                    fill="none"
                    strokeWidth="8"
                  />
                  <path
                    d="M0 0V-218q0 -18 18 -18h34"
                    fill="none"
                    stroke="#5daa98"
                    strokeWidth="3"
                  />
                  <rect
                    x="25"
                    y="-241"
                    width="50"
                    height="13"
                    rx="6"
                    fill="#ffda79"
                  />
                </g>
              )}
              <path
                d={`M0 0v460h18V130 Q18 48 ${span / 2} 48 T${span - 18} 130 V460h18V0Z`}
                fill="#145c60"
              />
              <path d={`M0 0h${span}v30H0Z`} fill="#2e8b84" />
              <path d={`M0 -3h${span}`} stroke="#ffbf55" strokeWidth="6" />
              <path
                d={`M${span * 0.39} 14h${span * 0.22}`}
                stroke="#ffedb6"
                strokeWidth="6"
              />
            </g>
          ))}
        </g>
        <g transform={`translate(${exit - 14} ${platform})`}>
          <path
            d={`M-20 0v-${city.trainHeight + 84}h-306v${city.trainHeight + 84}`}
            fill="none"
            stroke="#0c3b42"
            strokeWidth="10"
          />
          <path
            d={`M-350 -${city.trainHeight + 84}h350`}
            stroke="#50a293"
            strokeWidth="6"
          />
          <g transform={`translate(-290 -${city.trainHeight + 76})`}>
            <rect
              width="236"
              height="45"
              rx="5"
              fill="#072730"
              stroke="#328e86"
              strokeWidth="3"
            />
            <text
              x="16"
              y="29"
              fontSize="17"
              letterSpacing="2"
              fontWeight="900"
              fill="#ffcb60"
            >
              02　 /　 EXIT　 →
            </text>
          </g>
        </g>
        {city.flights.map(([from, to], i) => (
          <g key={i}>
            <Flight from={from} to={to} />
            <circle
              cx={from[0]}
              cy={from[1] - 41}
              r="5"
              fill="#ffd77e"
              stroke="#092e36"
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>
    </>
  )
}
