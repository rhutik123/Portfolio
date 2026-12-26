import { getOrder, scenarios, runChecks } from './orderDemo'
import React, { useState, useEffect, useRef } from 'react'
import { stops } from './camera'

const repeat = (count, fn) =>
  Array.from({ length: count }, (_, i) => (
    <React.Fragment key={i}>{fn(i)}</React.Fragment>
  ))
const ink = '#07262f',
  gold = '#ffb447',
  seafoam = '#7abea6'

export function Lab() {
  const [choice, set] = useState(0)
  const [stage, advance] = useState(-1)
  const [checks, report] = useState(null)
  const timer = useRef()
  useEffect(() => () => clearInterval(timer.current), [])
  const { user, id } = scenarios[choice]
  const result = getOrder(user, id)
  const end = { 401: 1, 400: 2, 404: 3, 403: 4, 200: 5 }[result.status]
  const running = stage >= 0 && stage < end
  function run() {
    clearInterval(timer.current)
    report(null)
    let i = 0
    advance(i)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      advance(end)
      return
    }
    timer.current = setInterval(() => {
      advance(++i)
      if (i === end) clearInterval(timer.current)
    }, 520)
  }
  function testAll() {
    clearInterval(timer.current)
    advance(-1)
    report(runChecks())
  }
  return (
    <>
      <div className="room-shell" aria-hidden="true">
        <div className="ceiling">
          {repeat(3, () => (
            <i />
          ))}
        </div>
        <div className="rackbank">
          {repeat(8, (i) => (
            <div className={running && i % 4 === stage % 4 ? 'busy' : ''}>
              <b />
              {repeat(7, (j) => (
                <i style={{ animationDelay: -(i + j) * 0.31 + 's' }} />
              ))}
            </div>
          ))}
        </div>
        <div className="raised-floor" />
      </div>
      <svg className="rack-reader" viewBox="0 0 56 100" aria-hidden="true">
        <g stroke="#06242d" strokeWidth="4" strokeLinejoin="round">
          <path fill="#397e80" d="M19 34H37V96H19Z" />
          <path fill="#79bba8" d="M8 98V90H48V98Z" />
          <rect x="3" y="8" width="50" height="43" rx="8" fill="#70b5a5" />
          <rect x="10" y="15" width="36" height="28" rx="5" fill="#0a3944" />
        </g>
        <circle cx="28" cy="29" r="7" fill="#ffab54" />
        <g className="reader-signal">
          <rect x="11" y="16" width="34" height="26" rx="4" fill="#7fffd4" />
          <path
            d="M19 29l6 6 12-13"
            stroke="#073b3e"
            strokeWidth="4"
            fill="none"
          />
        </g>
      </svg>
      <div className="console">
        <small>API demo · Browser simulation</small>
        <h2>
          Who can see <em>this order?</em>
        </h2>
        <div className="lab-grid">
          <div className="request">
            <code>GET /api/orders/{id}</code>
            <p className="identity">
              {user ? 'Signed in as user ' + user : 'Guest · no credentials'}
            </p>
            <div className="choices">
              {scenarios.map(({ label }, i) => (
                <button
                  key={label}
                  aria-pressed={choice === i}
                  onClick={() => {
                    clearInterval(timer.current)
                    set(i)
                    report(null)
                    advance(-1)
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="choices commands" aria-busy={running}>
              <button className="send" onClick={run} disabled={running}>
                Send request →
              </button>
              <button onClick={testAll}>Run all tests</button>
            </div>
          </div>
          <div
            className="readout"
            role="status"
            data-error={stage === end && result.status !== 200}
          >
            {checks ? (
              <>
                <b>
                  {checks.filter((c) => c.pass).length} / {checks.length} tests
                  passed
                </b>
                <table>
                  <thead>
                    <tr>
                      <th>Case</th>
                      <th>Expected</th>
                      <th>Actual</th>
                    </tr>
                  </thead>
                  <tbody>
                    {checks.map((c) => (
                      <tr key={c.label}>
                        <td>{c.label}</td>
                        <td>{c.expected}</td>
                        <td>
                          {c.actual} {c.pass ? '✓' : '×'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p>No order data on denial.</p>
              </>
            ) : (
              <>
                <b>
                  {stage < 0
                    ? 'Access policy'
                    : running
                      ? 'Checking…'
                      : result.status +
                        ' ' +
                        {
                          200: 'OK',
                          400: 'Bad Request',
                          401: 'Unauthorized',
                          403: 'Forbidden',
                          404: 'Not Found',
                        }[result.status]}
                </b>
                {stage < 0 ? (
                  <p>
                    Only the owner can read an order. Try another account or run
                    all five checks.
                  </p>
                ) : running ? (
                  <p>
                    {
                      [
                        'Sending request…',
                        'Checking credentials…',
                        'Validating the order ID…',
                        'Looking up the order in the database…',
                        'Checking ownership…',
                      ][stage]
                    }
                  </p>
                ) : (
                  <pre>
                    {JSON.stringify(
                      result.data ?? { error: result.message },
                      null,
                      2,
                    )}
                  </pre>
                )}
                <details key={choice + '-' + stage}>
                  <summary>View pseudocode</summary>
                  <pre>
                    {
                      'if not user: return 401\nif not valid(order_id): return 400\norder = find(order_id)\nif not order: return 404\nif user != order.owner: return 403\nreturn 200, order.status'
                    }
                  </pre>
                </details>
              </>
            )}
          </div>
        </div>
        <ol
          className="nodes"
          data-live={stage >= 0}
          style={{ '--progress': Math.max(0, stage) * 20 + '%' }}
        >
          {['Send', 'Auth', 'ID', 'Database', 'Owner?', 'Reply'].map(
            (label, i) => (
              <li
                key={label}
                className={stage >= i ? 'lit' : ''}
                data-denied={end !== 5 && stage === end && i === end}
              >
                {label}
              </li>
            ),
          )}
        </ol>
      </div>
      {stage >= 0 && (
        <div
          key={running ? 'out' : 'return'}
          aria-hidden="true"
          className={'packet ' + (running ? 'outbound' : 'returning')}
        >
          {running ? 'GET' : result.status}
        </div>
      )}
    </>
  )
}

export function Roof() {
  return (
    <svg
      className="gable"
      viewBox="0 0 400 149"
      aria-hidden="true"
      stroke="#07262f"
      strokeWidth="5"
      strokeLinejoin="round"
    >
      <path fill="#166366" d="M292 95V20h38v102Z" />
      <rect x="285" y="10" width="52" height="17" rx="3" fill="#5caa98" />
      <path fill="#217e7b" d="M25 127 200 17 375 127v22H25Z" />
      <path
        stroke="#5daa98"
        strokeWidth="3"
        d="M82 108h235M113 87h168M49 129h303"
      />
      <path fill="#0d4046" d="M6 125 200 3 394 125l-9 18L200 30 15 143Z" />
      <path
        stroke="#f5b29a"
        strokeWidth="5"
        d="m10 125 190-119 190 119"
        fill="none"
      />
      <circle cx="200" cy="95" r="34" fill="#104c52" />
      <circle cx="200" cy="95" r="25" fill="#ffd46b" />
      <path d="M175 95h50m-25-25v50" />
    </svg>
  )
}
export function HouseDetails() {
  return (
    <>
      <div className="post-flight" aria-hidden="true">
        <svg
          viewBox="0 0 180 82"
          stroke="#07262f"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          <path d="M97 41 54 5h26l59 32" fill="#ff9141" />
          <path
            d="M8 9h19l20 22h82q25 0 43 17 7 11-24 12H51Q20 60 13 41Z"
            fill="#fff1ce"
          />
          <path d="M10 12h16l20 20H13Z" fill="#ff9141" />
          <path d="M15 41q11 15 53 15h98" fill="none" stroke="#f67e38" />
          <path d="M138 35h11l11 7h-22Z" fill="#499e91" />
          {repeat(6, (i) => (
            <circle cx={57 + i * 13} cy="41" r="3" fill="#07262f" />
          ))}
          <path d="M94 48 55 78h28l51-30" fill="#ff9b3d" />
        </svg>
      </div>
    </>
  )
}
export function Education() {
  return (
    <div className="billboard">
      <small>Education　 /　 English · Hindi · Marathi</small>
      <h2>
        Along the <em>way.</em>
      </h2>
      <div>
        <article>
          <b>First year　·　CGPA 8.30</b>
          <h3>MSc Information Technology</h3>
          <p>Laxman Devram Sonawane College · Year 2 in progress</p>
        </article>
        <article>
          <b>2024　·　CGPA 8.15</b>
          <h3>BSc Computer Science</h3>
          <p>SICES College of Arts, Science & Commerce</p>
        </article>
      </div>
    </div>
  )
}

export function Panorama({ current, onNavigate }) {
  const points = [
    [38, 92],
    [184, 92],
    [270, 92],
    [332, 154],
    [409, 154],
    [471, 197],
    [565, 197],
    [760, 220],
  ]
  const path = 'M38 92H184Q226 122 270 92L332 154H438V197H631L670 220H760'
  return (
    <svg className="panorama" viewBox="0 0 800 252" aria-label="City route">
      <circle cx="606" cy="65" r="36" fill="#ffcd75" />
      {repeat(27, (i) => (
        <g
          transform={
            'translate(' + i * 31 + ' ' + (90 + ((i * 73) % 112)) + ')'
          }
        >
          <rect
            width="33"
            height={162 - ((i * 73) % 112)}
            fill={i % 2 ? '#0f4a50' : '#104c52'}
          />
          {repeat(6, (j) => (
            <rect
              x={5 + 13 * (j % 2)}
              y={8 + 17 * Math.floor(j / 2)}
              width="7"
              height="10"
              fill={i % 3 === j % 3 ? '#ffc268' : '#1c7372'}
            />
          ))}
        </g>
      ))}
      <path
        d="M0 92h184v160H0zM248 92h32v57h158v103H248zM430 197h204l36 23h130v32H430z"
        fill="#092e36"
      />
      <path
        d="M22 88V57l18-16 18 16v31M140 92V30h52v62M256 89V51h38v61M332 154V89h90v65M694 220v-46l55-38 37 38v46"
        fill="#328e86"
        stroke="#072831"
        strokeWidth="4"
      />
      <path
        d="M148 42h35v25h-35zM342 99h69v39h-69zM730 218v-42h25v42"
        fill="#ffce83"
      />
      <image href="/train.webp" x="455" y="175" width="160" height="18" />
      <path d={path} stroke="#27847f" strokeWidth="6" fill="none" />
      <path
        d={path}
        className="lit-line"
        pathLength="7"
        strokeDasharray={current + ' 12'}
        stroke="#ffb144"
        strokeWidth="5"
        fill="none"
      />
      {points.map(([x, y], i) => (
        <a
          key={i}
          href={'#' + stops[i].id}
          role="link"
          onClick={(e) => {
            e.preventDefault()
            onNavigate(stops[i].id)
          }}
          aria-label={stops[i].label}
        >
          <title>{stops[i].label}</title>
          <circle
            cx={x}
            cy={y}
            r="15"
            fill={i <= current ? gold : seafoam}
            stroke={ink}
            strokeWidth="4"
          />
          <text
            x={x}
            y={y + 5}
            fill={ink}
            textAnchor="middle"
            fontWeight="900"
            fontSize="15"
          >
            {i + 1}
          </text>
        </a>
      ))}
      <image
        href="/courier.webp"
        x={points[current][0] - 19}
        y={points[current][1] - 71}
        width="38"
        height="55"
      />
    </svg>
  )
}
export function CityMap({ current, onClose, onNavigate }) {
  const dialog = useRef(null)
  useEffect(() => {
    const el = dialog.current
    if (!el.open) el.showModal()
    return () => {
      if (el.open) el.close()
    }
  }, [])
  function selectStop(id) {
    if (dialog.current?.open) dialog.current.close()
    onNavigate(id)
  }
  return (
    <dialog
      ref={dialog}
      className="city-map"
      aria-label="City map"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose()
      }}
    >
      <div>
        <div className="city-map-head">
          <div>
            <small>Delivery route</small>
            <h2>City map</h2>
          </div>
          <button className="dismiss" onClick={onClose}>
            Close ×
          </button>
        </div>
        <Panorama current={current} onNavigate={selectStop} />
        <div className="lines">
          {stops.map(({ id, label }, i) => (
            <a
              key={id}
              href={'#' + id}
              className={i <= current ? 'visited' : ''}
              aria-current={i === current ? 'location' : undefined}
              onClick={(e) => {
                e.preventDefault()
                selectStop(id)
              }}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              {label}
            </a>
          ))}
        </div>
        <p className="city-map-status">
          Now at <b>{stops[current].label}</b>　 ·　 Choose any stop to jump
          there.
        </p>
      </div>
    </dialog>
  )
}
