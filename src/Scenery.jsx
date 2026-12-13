import React from 'react'

const ink = '#072730',
  gold = '#ffbc46',
  cream = '#fff2ca',
  seafoam = '#7dbfa8',
  jade = '#1a6f70'
const repeat = (n, render) =>
  Array.from({ length: n }, (_, i) => (
    <React.Fragment key={i}>{render(i)}</React.Fragment>
  ))
function Drawing({ className, box, children }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={box}
      fill="none"
      stroke={ink}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
    </svg>
  )
}

export function Metro() {
  return (
    <>
      <div className="canopy" aria-hidden="true">
        <b>01　 /　CITY LINE　 →</b>
        <i />
      </div>
      <div className="train" aria-hidden="true">
        <img src="/train.webp" alt="" />
        <div className="carriage">
          <div className="glass">
            <img src="/courier.webp" alt="" />
          </div>
          <i />
          <i />
        </div>
      </div>
    </>
  )
}

export function Machine({ type }) {
  return (
    <Drawing className="machine" box="0 0 110 88">
      <ellipse
        cx="55"
        cy="78"
        rx="50"
        ry="6"
        fill={ink}
        opacity=".18"
        stroke="none"
      />
      {type === 0 ? (
        <>
          {repeat(3, (i) => (
            <g transform={'translate(0 ' + i * 22 + ')'}>
              <rect x="12" y="11" width="84" height="22" rx="4" fill={jade} />
              <rect x="8" y="8" width="83" height="20" rx="4" fill={seafoam} />
              <path d="M15 15h27m-27 6h27" />
              <circle className="led" cx="77" cy="18" r="5" fill={gold} />
              <circle cx="61" cy="18" r="4" fill={cream} />
            </g>
          ))}
        </>
      ) : type === 1 ? (
        <>
          {repeat(3, (i) => (
            <g transform={'translate(0 ' + (39 - 16 * i) + ')'}>
              <path
                d="M21 12v18a34 10 0 0 0 68 0V12"
                fill={i === 2 ? gold : seafoam}
              />
              <ellipse cx="55" cy="12" rx="34" ry="10" fill={cream} />
              <path d="M32 26v5" stroke={cream} />
            </g>
          ))}
          <path d="M69 59h26v15H69z" fill={jade} />
          <path d="M75 58v-6a7 7 0 0 1 14 0v6" />
        </>
      ) : (
        <>
          <rect x="12" y="7" width="86" height="58" rx="6" fill={cream} />
          <rect x="18" y="13" width="74" height="43" rx="3" fill={ink} />
          <path d="M47 65v9H30v5h52v-5H65v-9" fill={seafoam} />
          {type === 2 ? (
            <>
              <path d="M26 25h28m-28 9h20m-20 9h24" stroke={seafoam} />
              <circle cx="78" cy="42" r="19" fill={gold} />
              <path d="m69 42 6 7 12-14" strokeWidth="5" />
            </>
          ) : (
            <path
              d="M40 25 28 35l12 10m28-20 12 10-12 10M59 21l-10 28"
              stroke={gold}
              strokeWidth="5"
            />
          )}
        </>
      )}
    </Drawing>
  )
}

export function PosterArt({ index }) {
  return (
    <Drawing className="poster-art" box="0 0 240 126">
      <circle
        cx="120"
        cy="63"
        r="57"
        fill={index === 1 ? '#ffca67' : '#ffdd8e'}
        stroke="none"
      />
      <path
        d="M14 99h38V71h15V58h18v44h73V79h19V48h18v41h27v20H14"
        fill={jade}
        opacity=".6"
        stroke="none"
      />
      <path d="M12 110h216M39 117h80m41 0h37" />
      <path
        d="M44 19v22M33 30h22m146 28v18m-9-9h18M173 9v12m-6-6h12"
        stroke={cream}
        strokeWidth="5"
      />
      <g className="poster-subject">
        {index === 0 ? (
          <>
            <path d="m60 53 58-29 61 28v40l-59 19-60-20Z" fill={gold} />
            <path d="M60 53l60 24 59-25v40l-59 19V77" fill="#ef6d28" />
            <path
              d="m60 53-20-16 61-26 17 13 21-14 61 22-21 20-61-28Z"
              fill={cream}
            />
            <path
              d="m60 53-15 16 60 24 15-16 17 15 58-24-16-16-59 25Z"
              fill="#ffc458"
            />
            <path d="M101 50h36" stroke={ink} strokeWidth="10" />
            <path
              d="M119 24v25m-10-10 10 11 11-11"
              stroke={cream}
              strokeWidth="5"
            />
          </>
        ) : index === 1 ? (
          <g transform="rotate(-8 120 65)">
            <rect x="66" y="25" width="111" height="80" rx="9" fill={jade} />
            <rect x="60" y="19" width="110" height="80" rx="8" fill={cream} />
            <path d="M60 44h110M83 11v18m63-18v18" strokeWidth="7" />
            {repeat(6, (i) => (
              <rect
                x={76 + (i % 3) * 27}
                y={54 + Math.floor(i / 3) * 20}
                width="14"
                height="11"
                rx="2"
                fill={seafoam}
              />
            ))}
            <circle cx="166" cy="86" r="26" fill={gold} />
            <path d="M166 69v17l11 5" strokeWidth="5" />
          </g>
        ) : (
          <>
            <path d="M61 34h104v69H61z" fill={jade} />
            <path d="M72 15h83l17 17v63H72z" fill={cream} />
            <path d="M155 15v18h17M84 32h36m-36 8h27" />
            {repeat(4, (i) => (
              <rect
                x={86 + i * 18}
                y={71 - i * 8}
                width="12"
                height={12 + i * 8}
                fill={i % 2 ? gold : seafoam}
              />
            ))}
            <circle cx="165" cy="81" r="25" fill={jade} />
            <path d="m157 70 19 11-19 11z" fill={cream} />
          </>
        )}
      </g>
    </Drawing>
  )
}

export function Seats() {
  return (
    <Drawing className="seats" box="0 0 510 85">
      {repeat(7, (i) => (
        <g transform={'translate(' + (i * 69 + 9) + ' 0)'}>
          <path d="M9 82V39h47v43" fill={ink} />
          <rect x="4" y="7" width="60" height="53" rx="14" fill={jade} />
          <path d="M12 23q0-9 12-9h24" stroke={seafoam} strokeWidth="4" />
          <rect x="0" y="49" width="68" height="20" rx="6" fill={ink} />
          <path d="M7 55h53" stroke={jade} />
        </g>
      ))}
    </Drawing>
  )
}

function Planter({ x }) {
  return (
    <g transform={'translate(' + x + ' 0)'}>
      <g className="fronds">
        <path
          d="M0-22Q-45-32-37-58Q-7-58 0-22Q-21-76 5-88Q24-73 0-22Q12-66 37-62Q44-32 0-22"
          fill={jade}
        />
        <path d="M-25-48-5-28M3-72 1-40M21-49 6-30" stroke={seafoam} />
      </g>
      <path d="M-22-31h44L16-1h-32Z" fill="#ed743b" />
      <rect x="-25" y="-35" width="50" height="10" rx="3" fill={gold} />
    </g>
  )
}
export function Rooftop({ garden = false }) {
  return garden ? (
    <Drawing className="terrace" box="0 -172 330 172">
      <path d="M2-155V0M2-109H326V-155V0M4-78h315M4-14h315" strokeWidth="6" />
      {repeat(12, (i) => (
        <path d={'M' + (15 + i * 26) + '-77V-14'} />
      ))}
      <path d="M0-155q169 67 330 0" strokeWidth="2" />
      {repeat(9, (i) => (
        <circle
          className="led"
          cx={i * 36 + 18}
          cy={-155 + ((134 * (i * 36 + 18)) / 330) * (1 - (i * 36 + 18) / 330)}
          r="5"
          fill={gold}
          strokeWidth="1.5"
        />
      ))}
      <Planter x={50} />
      <Planter x={277} />
      <path
        className="terrace-cat"
        d="M121-4q-10-33 20-38l3-17 11 13h18l11-13v29q9 10 0 26Z"
        fill="#0a353c"
      />
      <path d="M154-31h4m13 0h4" stroke={gold} />
      <path d="M139-5q-45 7-41-19" strokeWidth="8" />
    </Drawing>
  ) : (
    <Drawing className="rooftop" box="0 -126 270 126">
      <Planter x={44} />
      <path d="M101-10 87-83h107l13 73Z" fill={seafoam} />
      <path d="M100-10h132v9H100z" fill={jade} />
      <path
        d="M135-56l-9 10 12 8m21-18 11 10-9 8m-10-23-7 28"
        strokeWidth="4"
      />
      <path d="M251-34q23-6 10 18h-11M221-42h33l-4 39h-24Z" fill={gold} />
      <path
        className="steam"
        d="M233-52q12-13 0-24t0-22m10 42q9-9 2-18"
        stroke={cream}
      />
    </Drawing>
  )
}

export function Street() {
  return (
    <Drawing className="street" box="0 -286 440 286">
      <path d="M0-108h440V0H0Z" fill="#0a343b" />
      {repeat(12, (i) => (
        <g transform={'translate(' + i * 38 + ' 0)'}>
          <path d="M0 0v-116l10-8 10 8V0" fill={jade} />
          <path d="M4-112v88" stroke={seafoam} />
        </g>
      ))}
      <path d="M0-85h440v10H0ZM0-28h440v10H0Z" fill="#0e464c" />
      <path
        d="M330 0v-235q0-31-30-31h-18q-26 0-26 25"
        stroke="#227f7c"
        strokeWidth="10"
      />
      <circle
        cx="256"
        cy="-217"
        r="50"
        fill={gold}
        opacity=".12"
        stroke="none"
      />
      <circle cx="256" cy="-224" r="20" fill="#ffda82" />
      <path d="M224-228q31-53 64 0Z" fill={jade} />
      <Planter x={381} />
      <g strokeWidth="6">
        <circle cx="71" cy="-45" r="41" fill="#082c3499" stroke="#80c2aa" />
        <circle cx="223" cy="-45" r="41" fill="#082c3499" stroke="#80c2aa" />
        <path
          d="M71-45l49-58 24 58H71l49-58h79l-55 58m79 0-34-85h-21m-48 27-6-16h-14 29"
          stroke={ink}
          strokeWidth="12"
        />
        <path
          d="M71-45l49-58 24 58H71l49-58h79l-55 58m79 0-34-85h-21"
          stroke={gold}
        />
      </g>
    </Drawing>
  )
}
