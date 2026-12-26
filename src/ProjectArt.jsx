import React from 'react'

const ink = '#072730'
const cream = '#fff2ca'
const gold = '#ffbc46'
const coral = '#fa6a43'
const seafoam = '#7dbfa8'
const jade = '#1a6f70'
const cyan = '#66ffe4'
const amber = '#ffc64a'
const mint = '#b9e3ca'

/**
 * HomePilot — Smart Household Finance & Bill Automation
 * Isometric/layered household command center: dashboard, utility bills,
 * OCR invoice scan, split-payment ledger, calendar & spending chart.
 */
function HomePilotArt() {
  return (
    <g className="art-homepilot">
      {/* Subtle architectural house-roof silhouette behind dashboard */}
      <path
        d="M22 52 L130 10 L238 52 L228 58 L130 20 L32 58 Z"
        fill={coral}
        stroke={ink}
        strokeWidth="2.5"
      />
      <rect
        x="38"
        y="36"
        width="184"
        height="98"
        rx="10"
        fill={jade}
        stroke={ink}
        strokeWidth="2.5"
      />

      {/* Main household dashboard card */}
      <rect
        x="46"
        y="28"
        width="168"
        height="100"
        rx="9"
        fill={cream}
        stroke={ink}
        strokeWidth="2.8"
      />

      {/* Top bar: Household members + reminder bell */}
      <rect x="46" y="28" width="168" height="20" rx="8" fill={ink} stroke="none" />
      <rect x="46" y="40" width="168" height="8" fill={ink} stroke="none" />
      {/* Member avatars */}
      <circle cx="59" cy="38" r="5.5" fill={coral} stroke={cream} strokeWidth="1.5" />
      <circle cx="69" cy="38" r="5.5" fill={gold} stroke={cream} strokeWidth="1.5" />
      <circle cx="79" cy="38" r="5.5" fill={seafoam} stroke={cream} strokeWidth="1.5" />
      {/* Reminder milestone pills */}
      <rect x="136" y="33" width="22" height="10" rx="5" fill={jade} stroke="none" />
      <rect x="161" y="33" width="22" height="10" rx="5" fill={amber} stroke="none" />
      <circle cx="198" cy="38" r="5" fill={coral} stroke="none" />
      <path d="M196 38h4m-2-2v4" stroke={cream} strokeWidth="1.4" />

      {/* Utility bill tiles (Electricity, Water, Wi-Fi, Subscriptions) */}
      {[
        { x: 54, y: 54, fill: amber, label: 'bolt' },
        { x: 80, y: 54, fill: seafoam, label: 'drop' },
        { x: 106, y: 54, fill: coral, label: 'wifi' },
        { x: 132, y: 54, fill: mint, label: 'sub' },
      ].map((t) => (
        <g key={t.label}>
          <rect
            x={t.x}
            y={t.y}
            width="22"
            height="22"
            rx="5"
            fill={t.fill}
            stroke={ink}
            strokeWidth="1.8"
          />
          {t.label === 'bolt' && (
            <path
              d="M66 59l-4 6h4l-2 6 5-7h-4z"
              fill={ink}
              stroke="none"
            />
          )}
          {t.label === 'drop' && (
            <path
              d="M91 59c-2.5 3.5-3.5 5.5-3.5 7.2a3.5 3.5 0 007 0c0-1.7-1-3.7-3.5-7.2z"
              fill={ink}
              stroke="none"
            />
          )}
          {t.label === 'wifi' && (
            <g stroke={ink} strokeWidth="1.6">
              <path d="M112 64a7 7 0 0110 0" />
              <path d="M114.5 67a3.5 3.5 0 015 0" />
              <circle cx="117" cy="70" r="1.2" fill={ink} stroke="none" />
            </g>
          )}
          {t.label === 'sub' && (
            <g stroke={ink} strokeWidth="1.6">
              <rect x="137" y="60" width="12" height="10" rx="2" fill={cream} />
              <path d="M140 58v3m6-3v3m-9 3h12" />
            </g>
          )}
        </g>
      ))}

      {/* Partial payment split ledger bar */}
      <rect
        x="54"
        y="83"
        width="100"
        height="16"
        rx="4"
        fill="#ffffff"
        stroke={ink}
        strokeWidth="1.8"
      />
      <rect x="57" y="86" width="44" height="10" rx="2.5" fill={jade} stroke="none" />
      <rect x="103" y="86" width="28" height="10" rx="2.5" fill={gold} stroke="none" />
      <rect x="133" y="86" width="18" height="10" rx="2.5" fill={mint} stroke="none" />

      {/* Spending analytics mini bars */}
      <rect
        x="54"
        y="105"
        width="100"
        height="17"
        rx="4"
        fill={mint}
        stroke={ink}
        strokeWidth="1.6"
      />
      {[
        { x: 61, h: 7, c: jade },
        { x: 70, h: 11, c: jade },
        { x: 79, h: 6, c: jade },
        { x: 88, h: 12, c: coral },
        { x: 97, h: 9, c: jade },
      ].map((b) => (
        <rect
          key={b.x}
          x={b.x}
          y={119 - b.h}
          width="6"
          height={b.h}
          rx="1.5"
          fill={b.c}
          stroke="none"
        />
      ))}
      <path d="M111 116l10-5 10 2 14-6" stroke={ink} strokeWidth="2" />
      <circle cx="145" cy="107" r="2.2" fill={coral} stroke="none" />

      {/* Right panel: Mini recurring calendar */}
      <rect
        x="161"
        y="54"
        width="45"
        height="45"
        rx="5"
        fill="#ffffff"
        stroke={ink}
        strokeWidth="1.8"
      />
      <rect x="161" y="54" width="45" height="11" rx="4" fill={coral} stroke={ink} strokeWidth="1.8" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const active = (r === 0 && c === 2) || (r === 1 && c === 1) || (r === 2 && c === 3)
          return (
            <rect
              key={`${r}-${c}`}
              x={166 + c * 9.5}
              y={70 + r * 9}
              width="6.5"
              height="6"
              rx="1.5"
              fill={active ? (r === 1 ? gold : jade) : '#e5e0c8'}
              stroke="none"
            />
          )
        }),
      )}

      {/* AI extractor sparkle pill */}
      <rect
        x="161"
        y="105"
        width="45"
        height="17"
        rx="5"
        fill={ink}
        stroke={ink}
        strokeWidth="1.5"
      />
      <path d="M172 109l1.8 3.2 3.2 1.8-3.2 1.8-1.8 3.2-1.8-3.2-3.2-1.8 3.2-1.8z" fill={cyan} stroke="none" />
      <path d="M181 112h18m-18 5h12" stroke={cream} strokeWidth="2" />

      {/* Foreground left: OCR Invoice Document Scan */}
      <g transform="translate(14 68) rotate(-7)">
        <rect
          x="0"
          y="0"
          width="36"
          height="50"
          rx="4"
          fill={cream}
          stroke={ink}
          strokeWidth="2.4"
        />
        <path d="M6 10h24M6 18h18M6 26h22M6 34h14" stroke={jade} strokeWidth="2.2" />
        <rect x="6" y="39" width="14" height="5" rx="2" fill={gold} stroke="none" />
        {/* OCR Laser Scan Beam */}
        <path d="M-4 22h44" stroke={cyan} strokeWidth="3" />
        <rect x="-2" y="18" width="40" height="8" fill={cyan} opacity="0.22" stroke="none" />
      </g>

      {/* Foreground right: Paid verification badge */}
      <circle cx="222" cy="108" r="16" fill={seafoam} stroke={ink} strokeWidth="2.6" />
      <path d="M214 108l5.5 5.5 11-12" stroke={ink} strokeWidth="3.5" />
    </g>
  )
}

/**
 * CoreCraftr — PC Building & Hardware Compatibility
 * Partially assembled desktop PC chassis + motherboard, GPU, CPU, RAM,
 * floating component cards, compatibility trace lines & status verdict.
 */
function CoreCraftrArt() {
  return (
    <g className="art-corecraftr">
      {/* Desktop PC Chassis frame (3D depth) */}
      <path
        d="M52 22 L76 12 H178 L156 22 V128 H52 Z"
        fill={cream}
        stroke={ink}
        strokeWidth="2.6"
      />
      <path
        d="M156 22 L178 12 V118 L156 128 Z"
        fill={jade}
        stroke={ink}
        strokeWidth="2.6"
      />

      {/* Interior Motherboard PCB */}
      <rect
        x="62"
        y="30"
        width="84"
        height="88"
        rx="4"
        fill={ink}
        stroke={ink}
        strokeWidth="2"
      />
      {/* PCB copper/cyan traces */}
      <path
        d="M72 42h18v12m28-12v22M72 86h56"
        stroke={jade}
        strokeWidth="2"
      />

      {/* CPU Socket & Cooler Block */}
      <rect
        x="72"
        y="42"
        width="30"
        height="30"
        rx="4"
        fill={jade}
        stroke={seafoam}
        strokeWidth="2"
      />
      <circle cx="87" cy="57" r="9" fill={ink} stroke={cyan} strokeWidth="2" />
      <circle cx="87" cy="57" r="3" fill={gold} stroke="none" />

      {/* Dual RAM DIMM slots */}
      {[112, 120, 128, 136].map((x, idx) => (
        <rect
          key={x}
          x={x}
          y="38"
          width="4.5"
          height="32"
          rx="1.5"
          fill={idx % 2 === 0 ? gold : seafoam}
          stroke="none"
        />
      ))}

      {/* Seated GPU with Dual Cooling Fans */}
      <rect
        x="68"
        y="82"
        width="74"
        height="26"
        rx="5"
        fill={coral}
        stroke={cream}
        strokeWidth="2"
      />
      {[88, 122].map((cx) => (
        <g key={cx} transform={`translate(${cx} 95)`}>
          <circle r="9" fill={ink} stroke={cream} strokeWidth="1.5" />
          <path d="M0-6Q5-3 0 0T0 6M-6 0Q-3-5 0 0T6 0" stroke={seafoam} strokeWidth="1.8" />
        </g>
      ))}

      {/* Compatibility trace lines connecting floating hardware cards */}
      <path
        d="M44 50 H72 M44 96 H68 M200 48 H142 M200 94 H142"
        stroke={cyan}
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />
      <circle cx="72" cy="50" r="3" fill={cyan} stroke={ink} strokeWidth="1.4" />
      <circle cx="142" cy="48" r="3" fill={cyan} stroke={ink} strokeWidth="1.4" />

      {/* Floating Component Card 1 (Left-top: CPU Chip) */}
      <g transform="translate(14 34)">
        <rect x="0" y="0" width="34" height="32" rx="5" fill={gold} stroke={ink} strokeWidth="2.4" />
        <rect x="7" y="7" width="20" height="18" rx="3" fill={cream} stroke={ink} strokeWidth="1.8" />
        <path d="M12 13h10M12 19h7" stroke={ink} strokeWidth="2" />
      </g>

      {/* Floating Component Card 2 (Left-bottom: PSU 650W) */}
      <g transform="translate(14 80)">
        <rect x="0" y="0" width="34" height="30" rx="5" fill={seafoam} stroke={ink} strokeWidth="2.4" />
        <path d="M19 6l-5 8h5l-2 9 7-10h-5z" fill={ink} stroke="none" />
      </g>

      {/* Floating Component Card 3 (Right-top: Compatibility Fit) */}
      <g transform="translate(194 30)">
        <rect x="0" y="0" width="52" height="34" rx="6" fill={cream} stroke={ink} strokeWidth="2.4" />
        <circle cx="14" cy="17" r="7" fill={seafoam} stroke={ink} strokeWidth="1.8" />
        <path d="M10.5 17l2.5 2.5 5-5" stroke={ink} strokeWidth="2.2" />
        <path d="M25 13h20M25 21h14" stroke={jade} strokeWidth="2.4" />
      </g>

      {/* Floating Component Card 4 (Right-bottom: BIOS / Clearance Warning) */}
      <g transform="translate(194 78)">
        <rect x="0" y="0" width="52" height="32" rx="6" fill={amber} stroke={ink} strokeWidth="2.4" />
        <path d="M14 9l8 14H6Z" fill={cream} stroke={ink} strokeWidth="1.8" />
        <path d="M14 14v4m0 2.5v.5" stroke={ink} strokeWidth="2" />
        <path d="M26 13h19M26 20h13" stroke={ink} strokeWidth="2.2" />
      </g>
    </g>
  )
}

/**
 * TestPilot — API Testing & Automation
 * Chained HTTP request pipeline (POST -> extract -> GET),
 * request/response inspector with JSON, assertions & run history.
 */
function TestPilotArt() {
  return (
    <g className="art-testpilot">
      {/* Shadow layer */}
      <rect x="28" y="22" width="206" height="106" rx="10" fill={jade} stroke={ink} strokeWidth="2.5" />
      {/* Main API Workbench Window */}
      <rect x="22" y="16" width="206" height="106" rx="10" fill={cream} stroke={ink} strokeWidth="2.8" />
      {/* Window Header */}
      <path d="M22 34h206" stroke={ink} strokeWidth="2.4" />
      <circle cx="34" cy="25" r="3" fill={coral} stroke="none" />
      <circle cx="44" cy="25" r="3" fill={gold} stroke="none" />
      <circle cx="54" cy="25" r="3" fill={seafoam} stroke="none" />
      <rect x="148" y="20" width="68" height="10" rx="5" fill={ink} stroke="none" />
      <path d="M156 25h36" stroke={cyan} strokeWidth="2" />

      {/* Top Chained Request Pipeline: POST -> Extract -> GET */}
      <g>
        {/* Step 1: POST */}
        <rect x="32" y="42" width="54" height="20" rx="5" fill={coral} stroke={ink} strokeWidth="2" />
        <path d="M38 49h14M38 55h38" stroke={cream} strokeWidth="2.2" />

        {/* Arrow + Extraction variable pill */}
        <path d="M88 52h24" stroke={ink} strokeWidth="2.2" />
        <rect x="93" y="45" width="14" height="14" rx="7" fill={gold} stroke={ink} strokeWidth="1.8" />
        <path d="M97 52h6" stroke={ink} strokeWidth="2" />

        {/* Step 2: GET */}
        <rect x="114" y="42" width="54" height="20" rx="5" fill={jade} stroke={ink} strokeWidth="2" />
        <path d="M120 49h14M120 55h38" stroke={cream} strokeWidth="2.2" />

        {/* Arrow to Verdict */}
        <path d="M170 52h14" stroke={ink} strokeWidth="2.2" />
        <rect x="184" y="42" width="34" height="20" rx="5" fill={seafoam} stroke={ink} strokeWidth="2" />
        <path d="M194 52l4 4 9-9" stroke={ink} strokeWidth="2.6" />
      </g>

      {/* Bottom Left: JSON Response Inspector */}
      <rect x="32" y="69" width="96" height="44" rx="6" fill={ink} stroke={ink} strokeWidth="2" />
      <rect x="38" y="75" width="24" height="7" rx="3" fill={seafoam} stroke="none" />
      <path d="M40 89h28" stroke={gold} strokeWidth="2.4" />
      <path d="M72 89h38" stroke={cyan} strokeWidth="2.4" />
      <path d="M40 97h20" stroke={coral} strokeWidth="2.4" />
      <path d="M64 97h44" stroke={cream} strokeWidth="2.4" />
      <path d="M40 105h34" stroke={seafoam} strokeWidth="2.4" />

      {/* Bottom Right: Assertions & Run History */}
      <rect x="135" y="69" width="83" height="44" rx="6" fill="#ffffff" stroke={ink} strokeWidth="2" />
      {/* Assertion check rows */}
      {[77, 87].map((y) => (
        <g key={y}>
          <circle cx="144" cy={y} r="3.5" fill={seafoam} stroke={ink} strokeWidth="1.4" />
          <path d={`M152 ${y}h56`} stroke={ink} strokeWidth="2.2" />
        </g>
      ))}
      {/* Run history bars */}
      {[
        { x: 142, h: 10, c: seafoam },
        { x: 152, h: 12, c: seafoam },
        { x: 162, h: 8, c: coral },
        { x: 172, h: 13, c: seafoam },
        { x: 182, h: 11, c: seafoam },
        { x: 192, h: 13, c: seafoam },
      ].map((b) => (
        <rect
          key={b.x}
          x={b.x}
          y={108 - b.h}
          width="7"
          height={b.h}
          rx="1.5"
          fill={b.c}
          stroke={ink}
          strokeWidth="1.2"
        />
      ))}
    </g>
  )
}

/**
 * SignaVision AI — Computer Vision & Traffic Sign Recognition
 * Traffic sign inside CV scanning frame with Grad-CAM heatmap overlay,
 * CNN convolutional layer stack, and top-3 prediction probability bars.
 */
function SignaVisionArt() {
  return (
    <g className="art-signavision">
      {/* Left: CV Scanning Frame */}
      <rect x="16" y="18" width="90" height="96" rx="8" fill={ink} stroke={ink} strokeWidth="2.5" />
      {/* Corner brackets */}
      <path
        d="M24 34V25h11M87 25h11v9M24 98v9h11M87 107h11v-9"
        stroke={cyan}
        strokeWidth="2.8"
      />

      {/* Traffic Sign (Warning Triangle) */}
      <path
        d="M56 36q5-9 10 0l22 38q4 7-4 7H38q-8 0-4-7Z"
        fill={coral}
        stroke={cream}
        strokeWidth="2.2"
      />
      <path d="M61 44l17 30H44Z" fill={cream} stroke="none" />
      <path d="M61 54v9m0 6v1" stroke={ink} strokeWidth="4" />

      {/* Grad-CAM Heatmap Overlay */}
      <circle cx="61" cy="60" r="18" fill={gold} opacity="0.45" stroke="none" />
      <circle cx="61" cy="60" r="10" fill={coral} opacity="0.55" stroke="none" />
      {/* Laser scan line */}
      <path d="M20 62h82" stroke={cyan} strokeWidth="2.5" />

      {/* Secondary mini traffic sign silhouettes at bottom */}
      <circle cx="34" cy="126" r="10" fill={coral} stroke={ink} strokeWidth="2" />
      <rect x="29" y="124.5" width="10" height="3" fill={cream} stroke="none" />
      <polygon
        points="62,116 70,120 70,131 62,135 54,131 54,120"
        fill={gold}
        stroke={ink}
        strokeWidth="2"
      />

      {/* Center: CNN Processing Layer Stack */}
      <path d="M108 66h12" stroke={cyan} strokeWidth="2.2" />
      {[
        { x: 120, y: 34, w: 14, h: 64, c: jade },
        { x: 138, y: 42, w: 12, h: 48, c: seafoam },
        { x: 154, y: 50, w: 10, h: 32, c: gold },
      ].map((l, i) => (
        <g key={i}>
          <rect
            x={l.x}
            y={l.y}
            width={l.w}
            height={l.h}
            rx="3"
            fill={l.c}
            stroke={ink}
            strokeWidth="2"
          />
          <path
            d={`M${l.x + 3} ${l.y + 8}h${l.w - 6}M${l.x + 3} ${l.y + l.h - 8}h${l.w - 6}`}
            stroke={ink}
            strokeWidth="1.5"
          />
        </g>
      ))}
      <path d="M164 66h12" stroke={cyan} strokeWidth="2.2" />

      {/* Right: Top-3 Prediction Probability Panel */}
      <rect x="176" y="24" width="70" height="92" rx="8" fill={cream} stroke={ink} strokeWidth="2.6" />
      <rect x="183" y="32" width="56" height="10" rx="3" fill={ink} stroke="none" />
      <path d="M188 37h34" stroke={cyan} strokeWidth="2" />

      {/* Prediction bars */}
      {[
        { y: 52, w: 50, c: jade, labelW: 36 },
        { y: 74, w: 18, c: gold, labelW: 28 },
        { y: 96, w: 9, c: coral, labelW: 22 },
      ].map((p, idx) => (
        <g key={idx}>
          <path d={`M184 ${p.y}h${p.labelW}`} stroke={ink} strokeWidth="2.4" />
          <rect x="184" y={p.y + 5} width="54" height="8" rx="4" fill="#e5dec4" stroke={ink} strokeWidth="1.4" />
          <rect x="184" y={p.y + 5} width={p.w} height="8" rx="4" fill={p.c} stroke="none" />
        </g>
      ))}
    </g>
  )
}

/**
 * DataForge — Synthetic Data Generation Platform
 * Schema builder -> relational FK links -> generated records table
 * with data-quality simulation markers -> CSV / JSON / XLSX export.
 */
function DataForgeArt() {
  return (
    <g className="art-dataforge">
      {/* Left: Schema Builder Card */}
      <rect x="14" y="22" width="66" height="86" rx="7" fill={cream} stroke={ink} strokeWidth="2.6" />
      <rect x="14" y="22" width="66" height="16" rx="6" fill={jade} stroke={ink} strokeWidth="2.4" />
      <path d="M22 30h34" stroke={cream} strokeWidth="2.4" />

      {/* Schema fields */}
      {[
        { y: 46, c: gold },
        { y: 60, c: seafoam },
        { y: 74, c: coral },
        { y: 88, c: seafoam },
      ].map((f, i) => (
        <g key={i}>
          <rect x="20" y={f.y} width="10" height="8" rx="2" fill={f.c} stroke={ink} strokeWidth="1.4" />
          <path d={`M34 ${f.y + 4}h38`} stroke={ink} strokeWidth="2.2" />
        </g>
      ))}

      {/* Relational FK Connector Lines */}
      <path
        d="M80 50 C96 50, 92 40, 108 40 M80 78 C96 78, 92 92, 108 92"
        stroke={ink}
        strokeWidth="2.4"
      />
      <circle cx="80" cy="50" r="3.5" fill={gold} stroke={ink} strokeWidth="1.6" />
      <circle cx="108" cy="40" r="3.5" fill={cyan} stroke={ink} strokeWidth="1.6" />
      <circle cx="108" cy="92" r="3.5" fill={coral} stroke={ink} strokeWidth="1.6" />

      {/* Center: Generated Relational Table */}
      <rect x="108" y="18" width="138" height="84" rx="8" fill="#ffffff" stroke={ink} strokeWidth="2.6" />
      <rect x="108" y="18" width="138" height="17" rx="7" fill={ink} stroke="none" />
      {/* Table column headers */}
      <path d="M118 26.5h22M152 26.5h32M196 26.5h38" stroke={cream} strokeWidth="2.4" />
      {/* Grid dividers */}
      <path d="M146 35v67M190 35v67M108 52h138M108 69h138M108 86h138" stroke="#d9d3ba" strokeWidth="1.6" />

      {/* Generated data cells + Data Quality Simulation flags */}
      <path d="M116 44h22M154 44h28M198 44h36" stroke={jade} strokeWidth="2.6" />
      <path d="M116 60h22M198 60h32" stroke={jade} strokeWidth="2.6" />
      {/* Simulated NULL cell */}
      <rect x="153" y="55" width="30" height="10" rx="3" fill={amber} stroke={ink} strokeWidth="1.4" />
      {/* Simulated Duplicate / Outlier row */}
      <path d="M116 77h22M154 77h26" stroke={jade} strokeWidth="2.6" />
      <rect x="197" y="72" width="36" height="10" rx="3" fill={coral} stroke={ink} strokeWidth="1.4" />
      <path d="M116 94h22M154 94h28M198 94h34" stroke={jade} strokeWidth="2.6" />

      {/* Bottom: Export Format Badges (CSV, JSON, XLSX) */}
      <path d="M177 102v10" stroke={ink} strokeWidth="2.4" />
      {[
        { x: 108, w: 40, c: seafoam, label: 'CSV' },
        { x: 155, w: 44, c: gold, label: 'JSON' },
        { x: 206, w: 40, c: coral, label: 'XLSX' },
      ].map((ex) => (
        <g key={ex.label}>
          <rect
            x={ex.x}
            y="112"
            width={ex.w}
            height="20"
            rx="5"
            fill={ex.c}
            stroke={ink}
            strokeWidth="2.2"
          />
          <path
            d={`M${ex.x + 8} 122h${ex.w - 16}`}
            stroke={ink}
            strokeWidth="2.6"
          />
        </g>
      ))}

      {/* Seed badge on bottom-left */}
      <rect x="14" y="114" width="66" height="18" rx="9" fill={ink} stroke={ink} strokeWidth="2" />
      <circle cx="25" cy="123" r="4" fill={cyan} stroke="none" />
      <path d="M34 123h36" stroke={cream} strokeWidth="2.2" />
    </g>
  )
}

/**
 * RecallBox — Personal Knowledge Management
 * Force-directed Knowledge Graph + linked Note, Code & Link cards + tags.
 */
function RecallBoxArt() {
  return (
    <g className="art-recallbox">
      {/* Search & filter bar at top */}
      <rect x="26" y="14" width="208" height="18" rx="9" fill={cream} stroke={ink} strokeWidth="2.4" />
      <circle cx="38" cy="23" r="4" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M41 26l3 3M49 23h78" stroke={ink} strokeWidth="2" />
      <rect x="182" y="18" width="44" height="10" rx="5" fill={jade} stroke="none" />

      {/* Knowledge Graph edges */}
      <g stroke={ink} strokeWidth="2.2">
        <path d="M130 76 L72 56" />
        <path d="M130 76 L190 54" />
        <path d="M130 76 L80 112" />
        <path d="M130 76 L186 110" />
        <path d="M72 56 L80 112" strokeDasharray="4 3" stroke={jade} />
        <path d="M190 54 L186 110" strokeDasharray="4 3" stroke={coral} />
      </g>

      {/* Central Hub Node */}
      <circle cx="130" cy="76" r="16" fill={gold} stroke={ink} strokeWidth="2.8" />
      <circle cx="130" cy="76" r="7" fill={cream} stroke={ink} strokeWidth="2" />

      {/* Floating Card 1: Top-Left Note Card with Tags */}
      <g transform="translate(18 40)">
        <rect x="0" y="0" width="62" height="38" rx="6" fill={cream} stroke={ink} strokeWidth="2.4" />
        <path d="M8 10h34M8 18h46" stroke={ink} strokeWidth="2.2" />
        <rect x="8" y="24" width="18" height="7" rx="3.5" fill={seafoam} stroke="none" />
        <rect x="29" y="24" width="22" height="7" rx="3.5" fill={coral} stroke="none" />
      </g>

      {/* Floating Card 2: Top-Right Code Snippet Card */}
      <g transform="translate(178 38)">
        <rect x="0" y="0" width="64" height="38" rx="6" fill={ink} stroke={ink} strokeWidth="2.4" />
        <path d="M14 14l-5 5 5 5M24 14l5 5-5 5M20 12l-3 14" stroke={cyan} strokeWidth="2" />
        <path d="M35 15h20M35 23h14" stroke={cream} strokeWidth="2.2" />
      </g>

      {/* Floating Card 3: Bottom-Left Link / Resource Card */}
      <g transform="translate(26 92)">
        <rect x="0" y="0" width="64" height="34" rx="6" fill={seafoam} stroke={ink} strokeWidth="2.4" />
        <circle cx="14" cy="17" r="6" fill={cream} stroke={ink} strokeWidth="1.8" />
        <path d="M24 13h30M24 21h22" stroke={ink} strokeWidth="2.2" />
      </g>

      {/* Floating Card 4: Bottom-Right Revision History Card */}
      <g transform="translate(170 92)">
        <rect x="0" y="0" width="68" height="34" rx="6" fill={amber} stroke={ink} strokeWidth="2.4" />
        <circle cx="15" cy="17" r="7" fill={cream} stroke={ink} strokeWidth="1.8" />
        <path d="M15 13v4l3 2" stroke={ink} strokeWidth="2" />
        <path d="M27 13h31M27 21h22" stroke={ink} strokeWidth="2.2" />
      </g>

      {/* Graph terminal nodes */}
      <circle cx="72" cy="56" r="5" fill={coral} stroke={ink} strokeWidth="2" />
      <circle cx="190" cy="54" r="5" fill={cyan} stroke={ink} strokeWidth="2" />
      <circle cx="80" cy="112" r="5" fill={gold} stroke={ink} strokeWidth="2" />
      <circle cx="186" cy="110" r="5" fill={jade} stroke={ink} strokeWidth="2" />
    </g>
  )
}

/**
 * StudyBud — Collaborative Learning Community
 * Shared study room with participant avatars, discussion & voice-note cards,
 * live poll with voting bars, and study book/resource.
 */
function StudyBudArt() {
  return (
    <g className="art-studybud">
      {/* Room frame */}
      <rect x="20" y="18" width="220" height="106" rx="10" fill={cream} stroke={ink} strokeWidth="2.8" />
      <rect x="20" y="18" width="220" height="22" rx="9" fill={jade} stroke={ink} strokeWidth="2.6" />

      {/* Participant avatars in room header */}
      <circle cx="36" cy="29" r="6" fill={coral} stroke={cream} strokeWidth="1.6" />
      <circle cx="50" cy="29" r="6" fill={gold} stroke={cream} strokeWidth="1.6" />
      <circle cx="64" cy="29" r="6" fill={seafoam} stroke={cream} strokeWidth="1.6" />
      <rect x="166" y="24" width="62" height="10" rx="5" fill={ink} stroke="none" />
      <circle cx="174" cy="29" r="2.5" fill={cyan} stroke="none" />
      <path d="M181 29h38" stroke={cream} strokeWidth="2" />

      {/* Left: Discussion Bubble & Voice Note */}
      <g transform="translate(30 48)">
        <rect x="0" y="0" width="94" height="28" rx="7" fill={seafoam} stroke={ink} strokeWidth="2.2" />
        <path d="M10 10h66M10 18h46" stroke={ink} strokeWidth="2.2" />
        {/* Voice note pill */}
        <rect x="0" y="34" width="94" height="22" rx="11" fill={ink} stroke={ink} strokeWidth="2" />
        <polygon points="12,41 12,49 19,45" fill={gold} stroke="none" />
        {/* Audio waveform bars */}
        {[26, 32, 38, 44, 50, 56, 62, 68, 74, 80].map((x, idx) => {
          const h = [4, 9, 6, 11, 7, 10, 5, 8, 6, 4][idx]
          return (
            <rect
              key={x}
              x={x}
              y={45 - h / 2}
              width="3"
              height={h}
              rx="1.5"
              fill={idx < 5 ? cyan : cream}
              stroke="none"
            />
          )
        })}
      </g>

      {/* Right: Live Poll Card */}
      <g transform="translate(134 48)">
        <rect x="0" y="0" width="94" height="66" rx="7" fill="#ffffff" stroke={ink} strokeWidth="2.2" />
        <path d="M10 12h54" stroke={ink} strokeWidth="2.4" />
        {/* Poll option bars */}
        {[
          { y: 22, w: 58, c: coral },
          { y: 36, w: 34, c: seafoam },
          { y: 50, w: 20, c: gold },
        ].map((opt, idx) => (
          <g key={idx}>
            <rect x="10" y={opt.y} width="74" height="9" rx="4.5" fill="#ede7cd" stroke={ink} strokeWidth="1.4" />
            <rect x="10" y={opt.y} width={opt.w} height="9" rx="4.5" fill={opt.c} stroke="none" />
          </g>
        ))}
      </g>

      {/* Bottom-left: Open Study Book / Shared Material */}
      <g transform="translate(28 100)">
        <path
          d="M0 10q22-7 44 4 22-11 44-4v22q-24-5-44 4-20-9-44-4Z"
          fill={coral}
          stroke={ink}
          strokeWidth="2.2"
        />
        <path
          d="M6 5q18-5 38 7 20-12 38-7v22q-18-5-38 6-20-11-38-6ZM44 12v21"
          fill={cream}
          stroke={ink}
          strokeWidth="2"
        />
        <path d="M14 14h18M14 20h14M54 15h18" stroke={jade} strokeWidth="2" />
      </g>
    </g>
  )
}

/**
 * InsightLab — Data Analytics & Forecasting
 * Historical time-series chart, prediction interval band, multi-model forecast
 * vs baseline, anomaly marker, and MAE/RMSE evaluation cards.
 */
function InsightLabArt() {
  return (
    <g className="art-insightlab">
      {/* Main Analytics Dashboard Frame */}
      <rect x="18" y="16" width="224" height="114" rx="10" fill={cream} stroke={ink} strokeWidth="2.8" />

      {/* Top Data Prep Pipeline Strip */}
      <rect x="26" y="23" width="208" height="16" rx="5" fill={ink} stroke="none" />
      {[
        { x: 32, c: seafoam },
        { x: 72, c: gold },
        { x: 112, c: coral },
      ].map((step, i) => (
        <g key={i}>
          <rect x={step.x} y="26.5" width="28" height="9" rx="4.5" fill={step.c} stroke="none" />
          {i < 2 && <path d={`M${step.x + 30} 31h8`} stroke={cream} strokeWidth="1.8" />}
        </g>
      ))}
      <path d="M158 31h66" stroke={cyan} strokeWidth="2" />

      {/* Left/Center: Time-series & Forecast Chart */}
      <rect x="26" y="45" width="144" height="76" rx="6" fill="#ffffff" stroke={ink} strokeWidth="2" />
      {/* Gridlines */}
      <path d="M32 64h132M32 84h132M32 104h132" stroke="#e4dec4" strokeWidth="1.5" />
      {/* Train/Test date split line */}
      <path d="M114 48v70" stroke={jade} strokeWidth="2" strokeDasharray="3 3" />

      {/* Prediction interval confidence cone */}
      <path
        d="M114 82 L164 52 V86 L114 82 Z"
        fill={seafoam}
        opacity="0.38"
        stroke="none"
      />

      {/* Historical actual series */}
      <path
        d="M34 102 L52 92 L70 96 L88 64 L104 86 L114 82"
        stroke={ink}
        strokeWidth="2.8"
      />
      {/* Anomaly spike marker */}
      <circle cx="88" cy="64" r="6" fill={coral} stroke={ink} strokeWidth="2" />
      <path d="M88 50v4" stroke={coral} strokeWidth="2.2" />

      {/* Forecast curve (Model) */}
      <path
        d="M114 82 L138 72 L162 60"
        stroke={coral}
        strokeWidth="3"
      />
      {/* Baseline forecast (Dashed) */}
      <path
        d="M114 82 L162 82"
        stroke={gold}
        strokeWidth="2.4"
        strokeDasharray="4 3"
      />

      {/* Right: Model Evaluation Metrics (MAE / RMSE) */}
      <rect x="176" y="45" width="58" height="35" rx="6" fill={jade} stroke={ink} strokeWidth="2" />
      <path d="M184 54h24" stroke={cream} strokeWidth="2.2" />
      <rect x="184" y="61" width="42" height="10" rx="3" fill={ink} stroke="none" />
      <path d="M188 66h24" stroke={cyan} strokeWidth="2.2" />

      <rect x="176" y="86" width="58" height="35" rx="6" fill={amber} stroke={ink} strokeWidth="2" />
      <path d="M184 95h28" stroke={ink} strokeWidth="2.2" />
      {/* Model comparison mini bars */}
      <rect x="184" y="102" width="40" height="5" rx="2.5" fill={jade} stroke="none" />
      <rect x="184" y="110" width="26" height="5" rx="2.5" fill={coral} stroke="none" />
    </g>
  )
}

/**
 * PropNexus — Enterprise Property Management & Business Operations CRM
 * Central multi-storey tower & command dashboard surrounded by interconnected
 * inventory hierarchy, sales/booking pipeline, selfie/GPS attendance + payroll,
 * and OCR document/audit workflows.
 */
function PropNexusArt() {
  return (
    <g className="art-propnexus">
      {/* Interconnecting enterprise bus lines */}
      <path
        d="M72 42 H102 M72 100 H102 M158 42 H188 M158 100 H188"
        stroke={cyan}
        strokeWidth="2.2"
        strokeDasharray="4 3"
      />
      <circle cx="102" cy="42" r="3" fill={cyan} stroke={ink} strokeWidth="1.4" />
      <circle cx="158" cy="42" r="3" fill={cyan} stroke={ink} strokeWidth="1.4" />
      <circle cx="102" cy="100" r="3" fill={cyan} stroke={ink} strokeWidth="1.4" />
      <circle cx="158" cy="100" r="3" fill={cyan} stroke={ink} strokeWidth="1.4" />

      {/* Central Architectural Multi-Storey Tower & Command Frame */}
      <rect x="96" y="16" width="68" height="112" rx="8" fill={ink} stroke={ink} strokeWidth="2.6" />
      {/* Tower Roofline / Crown */}
      <path d="M108 16 L130 7 L152 16 Z" fill={coral} stroke={ink} strokeWidth="2.2" />
      {/* Tower Body */}
      <rect x="103" y="22" width="54" height="92" rx="4" fill={cream} stroke={ink} strokeWidth="2" />
      {/* Floor tiers & unit status windows (Available = seafoam, Reserved = gold, Booked = coral) */}
      {[
        { y: 28, cols: [seafoam, gold, seafoam] },
        { y: 44, cols: [coral, coral, gold] },
        { y: 60, cols: [seafoam, seafoam, coral] },
        { y: 76, cols: [gold, seafoam, coral] },
      ].map((floor) => (
        <g key={floor.y}>
          <path d={`M105 ${floor.y + 12}h50`} stroke="#d8d1b6" strokeWidth="1.4" />
          {floor.cols.map((c, idx) => (
            <rect
              key={idx}
              x={108 + idx * 15}
              y={floor.y}
              width="12"
              height="9"
              rx="2"
              fill={c}
              stroke={ink}
              strokeWidth="1.4"
            />
          ))}
        </g>
      ))}
      {/* Tower Lobby / Ground Entrance */}
      <rect x="121" y="96" width="18" height="18" rx="2" fill={jade} stroke={ink} strokeWidth="1.8" />
      <path d="M130 96v18" stroke={cream} strokeWidth="1.5" />
      {/* Bottom Status Strip */}
      <rect x="103" y="117" width="54" height="7" rx="3" fill={jade} stroke="none" />
      <path d="M108 120.5h28" stroke={cyan} strokeWidth="2" />

      {/* Top-Left Module: Hierarchical Inventory Tree (Project -> Tower -> Floor -> Flat) */}
      <g transform="translate(12 18)">
        <rect x="0" y="0" width="66" height="48" rx="7" fill={cream} stroke={ink} strokeWidth="2.4" />
        <rect x="0" y="0" width="66" height="13" rx="6" fill={jade} stroke={ink} strokeWidth="2.2" />
        <path d="M8 6.5h30" stroke={cream} strokeWidth="2.2" />
        {/* Hierarchy tree nodes */}
        <path d="M12 19v19M12 24h10M12 31h14M12 38h18" stroke={ink} strokeWidth="1.8" />
        <rect x="24" y="21" width="32" height="5.5" rx="2.5" fill={seafoam} stroke="none" />
        <rect x="28" y="28" width="28" height="5.5" rx="2.5" fill={gold} stroke="none" />
        <rect x="32" y="35" width="24" height="5.5" rx="2.5" fill={coral} stroke="none" />
      </g>

      {/* Bottom-Left Module: Sales CRM, Booking & Approval Lock */}
      <g transform="translate(12 76)">
        <rect x="0" y="0" width="66" height="48" rx="7" fill={mint} stroke={ink} strokeWidth="2.4" />
        {/* Lead avatar + pipeline steps */}
        <circle cx="14" cy="14" r="6" fill={coral} stroke={ink} strokeWidth="1.8" />
        <path d="M24 12h32M24 18h22" stroke={ink} strokeWidth="2.1" />
        {/* Booking lock / reservation status */}
        <rect x="8" y="26" width="50" height="15" rx="4" fill="#ffffff" stroke={ink} strokeWidth="1.8" />
        <circle cx="18" cy="33.5" r="4.5" fill={seafoam} stroke={ink} strokeWidth="1.4" />
        <path d="M16 33.5l1.5 1.5 3-3" stroke={ink} strokeWidth="1.6" />
        <path d="M27 33.5h24" stroke={jade} strokeWidth="2.4" />
      </g>

      {/* Top-Right Module: Workforce Selfie/GPS Attendance & Payroll */}
      <g transform="translate(182 18)">
        <rect x="0" y="0" width="66" height="48" rx="7" fill={cream} stroke={ink} strokeWidth="2.4" />
        {/* Selfie frame */}
        <rect x="7" y="8" width="20" height="20" rx="4" fill={ink} stroke={ink} strokeWidth="1.6" />
        <circle cx="17" cy="15" r="4" fill={gold} stroke="none" />
        <path d="M11 25c1.5-3.5 10.5-3.5 12 0" fill={seafoam} stroke="none" />
        {/* GPS Location Pin */}
        <path
          d="M44 9a6 6 0 016 6c0 4.5-6 10-6 10s-6-5.5-6-10a6 6 0 016-6z"
          fill={coral}
          stroke={ink}
          strokeWidth="1.6"
        />
        <circle cx="44" cy="15" r="2" fill={cream} stroke="none" />
        {/* Payroll bar */}
        <rect x="7" y="33" width="52" height="9" rx="4" fill={amber} stroke={ink} strokeWidth="1.6" />
        <path d="M13 37.5h26" stroke={ink} strokeWidth="2.2" />
      </g>

      {/* Bottom-Right Module: OCR Bill Scan & Audit Shield */}
      <g transform="translate(182 76)">
        <rect x="0" y="0" width="66" height="48" rx="7" fill={ink} stroke={ink} strokeWidth="2.4" />
        {/* Document */}
        <rect x="8" y="8" width="26" height="32" rx="3" fill={cream} stroke={cream} strokeWidth="1.4" />
        <path d="M12 15h18M12 21h14M12 27h16M12 33h10" stroke={jade} strokeWidth="1.8" />
        {/* OCR Laser Scan Beam */}
        <path d="M5 23h32" stroke={cyan} strokeWidth="2.4" />
        {/* Audit / RBAC Shield */}
        <path
          d="M49 11l10 4v9c0 6.5-4.2 11.5-10 14-5.8-2.5-10-7.5-10-14v-9z"
          fill={seafoam}
          stroke={cream}
          strokeWidth="1.8"
        />
        <path d="M45 24l3 3 6-6" stroke={ink} strokeWidth="2.2" />
      </g>
    </g>
  )
}

function EstatePilotArt() {
  return (
    <g>
      <path d="M12 119h236" strokeWidth="4" />
      <path d="M23 119V43l45-22 29 13v85" fill={jade} />
      <path d="M23 43l45-22v98H23z" fill={seafoam} />
      {[47, 66, 85].map(y => (
        <g key={y} transform={`translate(32 ${y})`}>
          <path d="M0 0h9v9H0zM17 0h9v9h-9z" fill={cream} />
          <path d="M44 0h10v9H44z" fill={gold} />
        </g>
      ))}
      <path d="M39 119v-15h14v15" fill={ink} />
      <g transform="rotate(-8 132 73)">
        <rect x="91" y="23" width="80" height="102" rx="6" fill={ink} />
        <rect x="86" y="18" width="80" height="102" rx="6" fill={cream} />
        <path d="M98 32h39M98 41h22" strokeWidth="4" />
        <path d="M98 53h55v34H98z" fill={mint} />
        <path d="M118 53v14h-8m8 10v10m0-16h35m-14 0V53" />
        <path d="M99 100h43" stroke={gold} strokeWidth="10" />
        <path d="M99 100h43M99 110h26" />
      </g>
      <path d="M164 15h69q10 0 10 10v28q0 10-10 10h-41l-17 13V63h-11q-10 0-10-10V25q0-10 10-10Z" fill={ink} />
      <path d="M179 25q1 12 13 14-12 1-13 13-2-11-13-13 11-2 13-14Z" fill={gold} stroke={gold} />
      <path d="M201 34h29m-29 10h20" stroke={cyan} strokeWidth="4" />
      <path d="M146 100h36" strokeDasharray="4 5" />
      <circle cx="207" cy="99" r="21" fill={coral} />
      <path d="m197 99 7 7 14-15" stroke={cream} strokeWidth="5" />
    </g>
  )
}

const projectIllustrations = {
  estate: EstatePilotArt,
  propnexus: PropNexusArt,
  bills: HomePilotArt,
  hardware: CoreCraftrArt,
  tests: TestPilotArt,
  vision: SignaVisionArt,
  forge: DataForgeArt,
  knowledge: RecallBoxArt,
  rooms: StudyBudArt,
  forecast: InsightLabArt,
}

export function PosterArt({ art, variant = 'card' }) {
  const Illustration = projectIllustrations[art] || HomePilotArt
  return (
    <svg
      aria-hidden="true"
      className={`poster-art ${variant === 'modal' ? 'poster-art--modal' : ''}`}
      viewBox="0 0 260 140"
      fill="none"
      stroke={ink}
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <circle cx="130" cy="70" r="62" fill="#ffdd8e" opacity="0.72" stroke="none" />
      <g className="poster-subject">
        <Illustration />
      </g>
    </svg>
  )
}
