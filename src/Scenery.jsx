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

const coral = '#fa6a43'
const posterSubjects = {
  bills: (
    <>
      <path d="M58 58v49h103V51l-51-37Z" fill={cream} />
      <path
        d="M137 30V14h15v30M44 56l66-48 65 48-9 10-56-41-58 41Z"
        fill={coral}
      />
      <path
        d="M77 107V71a14 14 0 0128 0v36M118 59h24v24h-24zM130 60v22m-11-11h22"
        fill={jade}
      />
      <circle cx="97" cy="88" r="2" fill={gold} />
      <g transform="rotate(10 166 77)">
        <path d="M143 42l6 5 6-5 6 5 6-5 6 5 6-5 6 5v62h-42Z" fill={cream} />
        <path d="M153 60h21m-21 9h14m-14 9h12" />
        <circle cx="181" cy="92" r="19" fill={seafoam} />
        <path d="M172 92l6 6 12-14" strokeWidth="5" />
      </g>
    </>
  ),
  hardware: (
    <>
      <path d="M66 22l30-11h83l-28 11v88H66Z" fill={cream} />
      <path d="M151 22l28-11v87l-28 12Z" fill={jade} />
      <path d="M76 32h65v67H76Z" fill={ink} />
      {[50, 81].map((y) => (
        <g key={y} transform={'translate(121 ' + y + ')'}>
          <circle r="15" fill={seafoam} />
          <path d="M0-11Q10-5 0 0T0 11M-11 0Q-5-10 0 0T11 0" />
        </g>
      ))}
      <path d="M160 31l10-4m-10 12 10-4m-10 12 10-4" stroke={gold} />
      <g transform="translate(70 77) rotate(-12)">
        {[-18, -6, 6, 18].map((x) => (
          <path key={x} d={`M${x} -32v64M-32 ${x}h64`} strokeWidth="5" />
        ))}
        <rect x="-24" y="-24" width="48" height="48" rx="5" fill={jade} />
        <rect x="-15" y="-15" width="30" height="30" rx="3" fill={gold} />
        <path d="M-8-2v-6h6" stroke={cream} />
      </g>
    </>
  ),
  tests: (
    <>
      <rect x="48" y="24" width="134" height="81" rx="9" fill={jade} />
      <rect x="43" y="18" width="134" height="81" rx="9" fill={cream} />
      <path
        d="M44 38h132M77 53L62 66l15 13m31-26 15 13-15 13M98 50L87 82"
        strokeWidth="5"
      />
      {[56, 67, 78].map((x) => (
        <circle key={x} cx={x} cy="28" r="3" fill={coral} stroke="none" />
      ))}
      <path d="M137 56h24m-24 10h15" stroke={jade} />
      <circle cx="172" cy="82" r="29" fill={seafoam} />
      <path d="M157 81l11 11 19-22" strokeWidth="8" />
    </>
  ),
  forecast: (
    <>
      <path d="M57 101V22h120v79Z" fill={cream} />
      <path d="M67 42h99M67 62h99M67 82h99" stroke={seafoam} strokeWidth="2" />
      <path d="M72 94V71h16v23m10 0V59h16v35m10 0V46h16v48" fill={jade} />
      <path
        d="M68 60l29-16 24 4 34-33m-14 0h14v14"
        stroke={coral}
        strokeWidth="6"
      />
      <path d="M178 89l22 22" strokeWidth="13" />
      <circle cx="162" cy="72" r="26" fill={gold} />
      <circle cx="162" cy="72" r="19" fill={cream} />
      <path d="M147 80l10-11 9 5 10-12" stroke={jade} strokeWidth="4" />
    </>
  ),
  vision: (
    <>
      <path d="M115 75h10v36h-10Z" fill={seafoam} />
      <path
        d="M109 17q11-18 22 0l39 67q6 12-8 12H78q-14 0-8-12Z"
        fill={coral}
      />
      <path d="M120 29l31 54H89Z" fill={cream} />
      <path d="M120 50v13m0 10v1" strokeWidth="7" />
      <path
        d="M50 43V21h24m92 0h24v22M50 78v24h24m92 0h24V78"
        strokeWidth="5"
      />
      <path d="M42 66h156" stroke="#66ffe4" strokeWidth="3" />
    </>
  ),
  rooms: (
    <>
      <path
        d="M42 63q38-15 78 7 40-22 78-7v45q-47-9-78 7-31-16-78-7Z"
        fill={jade}
      />
      <path
        d="M51 53q31-9 69 13 38-22 69-13v46q-33-9-69 12-36-21-69-12ZM120 66v45"
        fill={cream}
      />
      <path
        d="M65 76q20-2 42 10M65 86q20-2 32 6M175 80q-20-2-42 10"
        stroke={jade}
      />
      <path
        d="M74 12h53q9 0 9 9v20q0 9-9 9H99L85 62V50H74q-9 0-9-9V21q0-9 9-9Z"
        fill={seafoam}
      />
      <path d="M81 26h34M81 36h20" />
      <path
        d="M134 29h39q8 0 8 8v16q0 8-8 8h-7v11l-16-11h-16q-8 0-8-8V37q0-8 8-8Z"
        fill={coral}
      />
      <path d="M140 45h1m11 0h1m11 0h1" strokeWidth="5" stroke={cream} />
    </>
  ),
}

export function PosterArt({ art }) {
  return (
    <Drawing className="poster-art" box="0 0 240 126">
      <circle cx="120" cy="63" r="57" fill="#ffdd8e" stroke="none" />
      <path
        d="M14 99h18V71h15V58h18v44h99V79h26V48h12v41h20v20H14"
        fill={jade}
        opacity=".55"
        stroke="none"
      />
      <path d="M12 110h216M39 117h80m41 0h37" />
      <path
        d="M29 25v16m-8-8h16m174 31v14m-7-7h14M196 10v12m-6-6h12"
        stroke={cream}
        strokeWidth="4"
      />
      <g className="poster-subject">{posterSubjects[art]}</g>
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
