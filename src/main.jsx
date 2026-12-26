import { Courier } from './Courier'
import React, { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import './city.css'
import './districts.css'
import './journey.css'
import './type.css'
import './pacific.css'
import { Lab, Education, CityMap, HouseDetails, Roof } from './Districts'
import { Metro, Rooftop, Street, Machine, PosterArt, Seats } from './Scenery'
import { projects, coreCraftrDemo } from './projects'
import { useCamera, stops } from './camera'

const skills = [
  [
    'REST APIs & services',
    'Python · Django · Django REST Framework',
    'Django Forms, authentication and role-based access',
  ],
  [
    'Data & background jobs',
    'PostgreSQL · SQLite · Django ORM',
    'Row locking, transactions and jobs with Celery and Redis',
  ],
  [
    'Testing & automation',
    'pytest · Django TestCase · HTTPX',
    'API assertions, mock responses and concurrency tests',
  ],
]
const experiences = [
  {
    company: 'Bhavani Enterprises',
    tag: 'Full-time',
    position: 'CRM & AI Automation Specialist',
    duration: '3 years',
    accent: 'gold',
    groups: [
      {
        label: 'CRM development',
        items: [
          'Improved a custom CRM across Django, Node.js and Vue components.',
        ],
      },
      {
        label: 'Business automation',
        items: [
          'Automated sales follow-ups, billing, attendance and inventory workflows.',
          'Integrated the Meta WhatsApp Cloud API for CRM messaging.',
        ],
      },
      {
        label: 'AI integration & maintenance',
        items: [
          'Connected AI-assisted document management and attendance features to the CRM.',
          'Debugged integrations and improved existing features.',
        ],
      },
    ],
  },
  {
    company: 'Technosistem Pvt. Ltd.',
    tag: 'Internship',
    position: 'Junior Technology Developer Intern',
    duration: 'November 2025 – April 2026',
    accent: 'seafoam',
    groups: [
      {
        label: 'Backend development',
        items: [
          'Helped implement backend features and connect web application components.',
        ],
      },
      {
        label: 'Operations & reporting',
        items: [
          'Worked on invoice generation, recurring reports and delivery assignments.',
          'Prepared operational data for reporting.',
        ],
      },
      {
        label: 'Testing & support',
        items: [
          'Checked application behaviour, investigated bugs and documented deployment steps.',
        ],
      },
    ],
  },
]

function Art({ name, className = name }) {
  return (
    <img
      className={className}
      draggable="false"
      alt=""
      src={'/' + name + '.webp'}
    />
  )
}
function Landing({ className = '' }) {
  return (
    <span className={'landing ' + className} aria-hidden="true">
      <Art name="courier" />
    </span>
  )
}
function CourierMark() {
  return (
    <svg
      viewBox="0 0 76 52"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="mark-day" stroke="#bc411d" strokeWidth="3">
        <circle cx="54" cy="21" r="12" fill="#ff6030" />
        <path d="M54 2v3m13 3-3 3m9 10h-3m-3 13-3-3M41 8l3 3" />
      </g>
      <g className="mark-night" fill="#ffe899">
        <path d="M56 3a17 17 0 1 0 17 24A19 19 0 0 1 56 3Z" />
        <path d="M65 2q0 7 6 7-6 0-6 7 0-7-6-7 6 0 6-7M73 12l1 3 2 1-2 1-1 3-1-3-3-1 3-1Z" />
      </g>
      <path stroke="currentColor" strokeWidth="3.5" d="M4 27h8M1 35h8m-1 8h7" />
      <g transform="rotate(-10 36 32)" stroke="#062b36" strokeWidth="3">
        <rect x="27" y="10" width="19" height="10" rx="5" fill="#ffb443" />
        <rect x="14" y="16" width="46" height="31" rx="13" fill="#ff8c22" />
        <path d="M21 22q3-4 12-3" stroke="#ffdb7d" strokeWidth="2" />
        <circle cx="19" cy="34" r="6.5" fill="#f06719" />
        <rect x="28" y="21" width="31" height="21" rx="8" fill="#092939" />
        <path
          d="M34 34q3-10 6 0m7 0q3-10 6 0"
          stroke="#fff5d7"
          strokeWidth="2.6"
        />
      </g>
    </svg>
  )
}
function Header({ current, showMap }) {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <a
        href="#hero"
        className="brand"
        aria-label="Rhutik Bhoir home"
        onClick={() => setOpen(false)}
      >
        <CourierMark />
      </a>
      <button
        className="map-button"
        onClick={() => {
          setOpen(false)
          showMap()
        }}
      >
        City map <span>↗</span>
      </button>
      <a
        className="mobile-resume"
        href="/Rhutik-Bhoir.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Résumé ↗
      </a>
      <button
        className="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close ×' : 'Menu +'}
      </button>
      <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
        {stops
          .filter((s) =>
            [
              'intro',
              'skills',
              'lab',
              'work',
              'experience',
              'contact',
            ].includes(s.id),
          )
          .map(({ id, label }) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={id === stops[current].id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        <a href="/Rhutik-Bhoir.pdf" target="_blank" rel="noreferrer">
          Résumé ↗
        </a>
      </nav>
    </header>
  )
}
function Skills() {
  return (
    <>
      <h2>Skills</h2>
      <div className="workshop">
        <Landing />
        <div className="backend">
          <i className="lamp" />
          <h3>Backend</h3>
          {skills.map(([name, stack, detail], i) => (
            <div key={name}>
              <Machine type={i} />
              <h4>{name}</h4>
              <strong>{stack}</strong>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <div className="shelves">
          <div>
            <Machine type={3} />
            <h3>Frontend</h3>
            <strong>React · TypeScript · JavaScript</strong>
            <p>HTMX, Tailwind CSS and Django templates</p>
          </div>
          <div>
            <h3>AI integrations</h3>
            <strong>Ollama · LangGraph · pgvector</strong>
            <p>OCR, embeddings, RAG and tool calling</p>
          </div>
          <Art name="tools" />
        </div>
        <div className="bench">
          <b>Workflow</b> Git · GitHub · Docker · GitHub Actions
        </div>
      </div>
    </>
  )
}
function CaseStudy({ project, onClose }) {
  const ref = useRef(null)
  const technical = useRef(null)
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  function close() {
    if (ref.current.classList.contains('leaving')) return
    ref.current.classList.add('leaving')
    Promise.allSettled(ref.current.getAnimations().map((a) => a.finished)).then(
      onClose,
    )
  }
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <article>
        <div className="casebar">
          <button onClick={close}>← Back to work</button>
          <span>{project.summary}</span>
          <button
            className="jump-tech"
            onClick={() => {
              technical.current.focus({ preventScroll: true })
              technical.current.scrollIntoView({ block: 'start' })
            }}
          >
            Technical details ↓
          </button>
        </div>
        <div className="details">
          <div>
            <h2 id="case-title">{project.title}</h2>
            <strong className="case-stack">{project.stack}</strong>
            <h3>Problem</h3>
            <p>{project.problem}</p>
            <h3>What I built</h3>
            <p>{project.contribution}</p>
            <h3>Design decision</h3>
            <p>{project.decision}</p>
          </div>
          <aside>
            {project.screenshots?.length ? (
              project.screenshots.map(({ src, alt }) => (
                <img key={src} src={src} alt={alt} />
              ))
            ) : (
              <PosterArt art={project.art} variant="modal" />
            )}
            <h3>How it works</h3>
            <div className="flow">
              {project.flow.map((step) => (
                <b key={step}>{step}</b>
              ))}
            </div>
            <p>{project.example}</p>
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}{' '}
            <a href={project.code} target="_blank" rel="noreferrer">
              View on GitHub ↗
            </a>
          </aside>
        </div>
        <div className="technical">
          <h3 ref={technical} tabIndex={-1}>
            Technical details
          </h3>
          <div className="technical-grid">
            {project.technical.map(([heading, text]) => (
              <div key={heading}>
                <h4>{heading}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </dialog>
  )
}
function Cinema() {
  const booth = useRef(null)
  useLayoutEffect(() => {
    const projector = booth.current
    const screen = projector.parentElement.querySelector('.posters')
    // Local offsets exclude the moving camera and the project zoom.
    const align = () => {
      const lens = projector.offsetTop + projector.offsetHeight * 0.52
      const height = lens - screen.offsetTop - screen.offsetHeight + 20
      projector.style.setProperty('--beam', Math.max(24, height) + 'px')
    }
    const observer = new ResizeObserver(align)
    for (const node of [projector, screen, projector.parentElement])
      observer.observe(node)
    return () => observer.disconnect()
  }, [])
  const [selection, select] = useState(null)
  const [page, setPage] = useState(0)
  const totalPages = Math.ceil(projects.length / 3)
  // Spread the posters evenly so the last page never has a lone card.
  const pageSize = Math.floor(projects.length / totalPages)
  const extra = projects.length % totalPages
  const start = page * pageSize + Math.min(page, extra)
  const showing = projects.slice(start, start + pageSize + Number(page < extra))
  function openProject(e, project) {
    const rect = e.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty(
      '--center-x',
      rect.left + rect.width / 2 + 'px',
    )
    document.documentElement.style.setProperty(
      '--origin',
      rect.left + rect.width / 2 + 'px ' + (rect.top + rect.height / 2) + 'px',
    )
    select(project)
  }
  return (
    <>
      <div className="cinema-heading">
        <h2>
          Selected <em>work</em>
        </h2>
        <div className="reel">
          <span aria-live="polite">
            {start + 1}–{start + showing.length} of {projects.length}
          </span>
          {page > 0 && (
            <button
              aria-controls="project-posters"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              ← Previous
            </button>
          )}
          {page < totalPages - 1 && (
            <button
              aria-controls="project-posters"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            >
              More work →
            </button>
          )}
        </div>
      </div>
      <div
        className="posters"
        id="project-posters"
        data-count={showing.length}
      >
        {showing.map((project) => (
          <button
            className="poster"
            key={project.title}
            onClick={(e) => openProject(e, project)}
          >
            <span className="symbol" aria-hidden="true">
              <PosterArt art={project.art} />
            </span>
            <b>{project.title}</b>
            <small>{project.summary}</small>
            <span>{project.demo ? 'Project & live demo' : 'View project'} ↗</span>
          </button>
        ))}
      </div>
      <div className="supports" aria-hidden="true" />
      <Seats />
      <div ref={booth} className="projection">
        <i />
        <Art name="projector" />
        <Landing />
      </div>
      {selection && (
        <CaseStudy project={selection} onClose={() => select(null)} />
      )}
    </>
  )
}
import { Architecture } from './Architecture'

function CopyEmail() {
  const [message, setMessage] = useState('Copy email')
  async function copy() {
    const email = 'rhutikbhoir@gmail.com'
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied ✓')
    } catch {
      setMessage(email)
    }
  }
  return (
    <button className="copy-email" onClick={copy} aria-live="polite">
      {message}
    </button>
  )
}

function WeatherControls({ lighting, switchLight, rain, toggleRain }) {
  return (
    <div className="env-controls" role="group" aria-label="Environment controls">
      <button
        type="button"
        className="env-btn"
        onClick={toggleRain}
        aria-pressed={rain}
        aria-label={rain ? 'Turn rain off' : 'Turn rain on'}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 15.5a4 4 0 0 1-.5-7.95A5.5 5.5 0 0 1 16.7 6.4 3.8 3.8 0 0 1 18 13.8" />
          <path d="M9 18.5l-1 2.5m4.5-2.5-1 2.5m4.5-2.5-1 2.5" />
        </svg>
        <span>Rain {rain ? 'on' : 'off'}</span>
      </button>
      <button
        type="button"
        className="env-btn"
        onClick={switchLight}
        data-mode={lighting}
        aria-label={`Lighting mode: ${lighting}. Click to switch.`}
      >
        {lighting === 'Night' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />
          </svg>
        ) : lighting === 'Day' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2m0 14.6v2.2M4.9 4.9l1.6 1.6m11 11 1.6 1.6M2.5 12h2.2m14.6 0h2.2M4.9 19.1l1.6-1.6m11-11 1.6-1.6" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v2m6.4 1.6-1.4 1.4M3 16h18M7 16a5 5 0 0 1 10 0" />
          </svg>
        )}
        <span>Light · {lighting}</span>
      </button>
    </div>
  )
}

function App() {
  const { active: current, city, goTo } = useCamera()
  const [map, setMap] = useState(false)
  const showMap = () => setMap(true)
  function navigateTo(id) {
    setMap(false)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        goTo(id)
      })
    })
  }
  const [lighting, setLighting] = useState(() => {
    const param = new URLSearchParams(location.search).get('light')
    if (param === 'night') return 'Night'
    if (param === 'day') return 'Day'
    try {
      const saved = localStorage.getItem('portfolio-light')
      if (saved === 'Auto' || saved === 'Day' || saved === 'Night') return saved
    } catch {}
    return 'Auto'
  })
  function switchLight() {
    const next = { Auto: 'Day', Day: 'Night', Night: 'Auto' }[lighting]
    setLighting(next)
    try {
      localStorage.setItem('portfolio-light', next)
    } catch {}
  }
  const [rain, toggleRain] = useState(false)
  return (
    <>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'absolute' }}
      >
        <defs>
          {/* Cool the blue pigments in the original artwork while preserving warm lights. */}
          <filter id="tide" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              result="cool"
              values="
              0 0 0 0 0
              0 0 0 0 0
              0 0 0 0 0
              0 -5 5 0 0"
            />
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="
              .80 .55 -.65 0 .01
              .08 .29 .46 0 0
              .04 .28 .53 0 .05
              0 0 0 1 0"
            />
            <feComposite in2="cool" operator="in" />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
          <filter id="coastline" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
              .9 .88 -1.01 0 .03
              0 .68 .33 0 0
              0 .38 .44 0 0
              0 0 0 1 0"
            />
          </filter>
          {/* Only tint cool pigments. Keep warm skin, lit windows and gold details. */}
          <filter id="sea-ink" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              result="cool"
              values="
              0 0 0 0 0
              0 0 0 0 0
              0 0 0 0 0
              0 -5 5 0 0"
            />
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="
              .85 .7 -.65 0 0
              0 .26 .68 0 0
              0 .54 .32 0 .04
              0 0 0 1 0"
            />
            <feComposite in2="cool" operator="in" />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>
      </svg>
      <Header current={current} showMap={showMap} />
      <WeatherControls
        lighting={lighting}
        switchLight={switchLight}
        rain={rain}
        toggleRain={() => toggleRain((r) => !r)}
      />
      {map && (
        <CityMap
          current={current}
          onClose={() => setMap(false)}
          onNavigate={navigateTo}
        />
      )}
      <div className="timeline" aria-hidden="true">
        {stops.map((s) => (
          <div key={s.id} id={s.id} />
        ))}
      </div>
      <main data-light={lighting} data-stop={stops[current].id}>
        <div className="atmosphere" aria-hidden="true">
          <div className="distance" aria-hidden="true" />
          <div className="night-sky" aria-hidden="true" />
          <div className="skyline" />
          <div className="harbor" aria-hidden="true" />
          {rain && <div className="rain" aria-hidden="true" />}
          <div className="clouds">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="stage">
          <div className="world">
            <Architecture city={city} />
            <section className="hero" aria-label="Home">
              <div className="copy">
                <h1 aria-label="Rhutik Bhoir">
                  <span>Rhutik</span>{' '}
                  <span>
                    Bhoir
                    <svg aria-hidden="true" viewBox="0 0 100 90">
                      <path
                        fill="currentColor"
                        d="M6 48 19 0 32 4 14 50ZM27 56 73 12 84 25 33 64ZM40 76 96 63 98 78 41 84Z"
                      />
                    </svg>
                  </span>
                </h1>
                <p>
                  Django Developer <em>· Python Full-Stack</em>
                </p>
                <span>
                  I’ve spent 3 years building CRM features and automating business workflows.
                </span>
                <div className="hero-actions">
                  <a className="cta" href="#work">
                    View projects <span>↗</span>
                  </a>
                  <a className="try" href={coreCraftrDemo} target="_blank" rel="noreferrer">
                    Try CoreCraftr ↗
                  </a>
                </div>
                <a className="explore" href="#intro">
                  Scroll to explore ↓
                </a>
              </div>
              <div className="antenna" aria-hidden="true">
                <i />
              </div>
              <Rooftop />
              <div className="portrait">
                <svg className="seat" viewBox="0 0 553 606" aria-hidden="true">
                  <g stroke="#082932" strokeWidth="4" strokeLinejoin="round">
                    <path fill="#145b60" d="M49 535H476V606H49Z" />
                    <path fill="#0c3f45" d="M476 535L506 508V581L476 606Z" />
                    <path fill="#6fb6a0" d="M33 536L81 500H519L480 536Z" />
                    <path fill="#298680" d="M33 536H480V551H33Z" />
                    <path fill="#59a896" d="M89 583L132 551H535L501 583Z" />
                    <path fill="#1a6f70" d="M89 583H501V606H89Z" />
                    <path fill="#0f4a50" d="M501 583L535 551V579L501 606Z" />
                    <path
                      stroke="#9fd4bb"
                      strokeWidth="3"
                      d="M36 538H99M92 585H196M451 585H498"
                    />
                    <path
                      strokeWidth="2"
                      d="M68 551v45m87-11v18m-47-40h12m-44 8h9"
                    />
                  </g>
                  <g fill="#072831" opacity=".65">
                    <ellipse cx="167" cy="532" rx="109" ry="7" />
                    <ellipse cx="274" cy="579" rx="76" ry="6" />
                    <ellipse cx="476" cy="580" rx="39" ry="5" />
                    <ellipse cx="365" cy="602" rx="100" ry="5" />
                  </g>
                </svg>
                <div className="breathing">
                  <Art name="hero" className="person" />
                  <Art name="hero" className="palm" />
                  <Art name="hero" className="strand crown" />
                  <Art name="hero" className="strand fringe" />
                  <Art name="hero" className="strand curl" />
                  <Art name="hero" className="shirt" />
                  <svg
                    className="blink"
                    viewBox="0 0 553 606"
                    aria-hidden="true"
                  >
                    <path
                      fill="#d47c41"
                      d="M287 80Q293 73 308 83L304 90Q291 94 287 80M321 87Q330 80 350 96Q333 107 321 87"
                    />
                    <path
                      fill="none"
                      stroke="#341930"
                      strokeWidth="2.5"
                      d="M288 82q6 7 17 4m18 4q8 9 24 6"
                    />
                  </svg>
                </div>
                <Landing />
              </div>
            </section>
            <section className="intro" aria-label="About">
              <Rooftop garden />
              <svg className="vent" viewBox="0 0 200 110" aria-hidden="true">
                <g stroke="#072730" strokeWidth="5" strokeLinejoin="round">
                  <path
                    d="M5 108V79q0-15 15-15h155q16 0 16 15v29"
                    strokeWidth="13"
                    fill="none"
                  />
                  <path
                    d="M5 108V79q0-15 15-15h155q16 0 16 15v29"
                    stroke="#4fa293"
                    fill="none"
                  />
                  <path fill="#155f63" d="M38 108V19L52 9H157L168 22V108Z" />
                  <path fill="#328e86" d="M30 18H153V108H30Z" />
                  <circle cx="76" cy="63" r="37" fill="#092f37" />
                  <g className="impeller" fill="#6ab29e" strokeWidth="2">
                    {[0, 90, 180, 270].map((a) => (
                      <path
                        key={a}
                        transform={`rotate(${a} 76 63)`}
                        d="M76 63Q41 42 71 32Q88 32 76 63"
                      />
                    ))}
                  </g>
                  <circle cx="76" cy="63" r="7" fill="#ffa844" />
                  <path d="M121 42h20m-20 10h20m-20 10h20m-20 10h20" />
                </g>
              </svg>
              <Art name="garden" />
              <Art name="tank" />
              <div className="copy">
                <h2>
                  Hi, I’m <em>Rhutik.</em>
                </h2>
                <p>
                  I’m a Python and Django developer with three years of experience
                  building CRM tools and automating business workflows.
                </p>
                <p>
                  I build REST APIs, design PostgreSQL databases and create React
                  interfaces. I also use local AI models to build assistants that
                  answer questions from PDFs and cite the pages they used.
                </p>
              </div>
              <Landing />
            </section>
            <section className="skills" aria-label="Skills">
              <Skills />
            </section>
            <section className="lab" aria-label="Server room">
              <Lab />
              <Landing />
            </section>
            <section className="cinema" aria-label="Selected work">
              <Cinema />
            </section>
            <section className="experience" aria-label="Experience">
              <div className="station">
                <Metro />
                <Landing />
              </div>
              <h2>Experience</h2>
              <div className="experience-cards">
                {experiences.map((exp) => (
                  <article
                    key={exp.company}
                    className="exp-card"
                    data-accent={exp.accent}
                  >
                    <div className="exp-head">
                      <span className="exp-company">{exp.company}</span>
                      <span className="exp-tag">{exp.tag}</span>
                    </div>
                    <h3>{exp.position}</h3>
                    <p className="exp-meta">
                      <span>{exp.duration}</span>
                    </p>
                    <div className="exp-groups">
                      {exp.groups.map((group) => (
                        <div key={group.label} className="exp-group">
                          <h4 className="exp-cat">{group.label}</h4>
                          <ul className="exp-list">
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <section className="education" aria-label="Education">
              <Education />
              <Landing />
            </section>
            <section className="contact" aria-label="Contact">
              <Street />
              <HouseDetails />
              <div className="house">
                <Art name="door" />
                <Roof />
                <span className="number-plate">42</span>
                <Landing />
                <i className="letter" />
                <i className="glow" />
              </div>
              <div className="copy">
                <h2>
                  Let’s build
                  <br />
                  <em>together.</em>
                </h2>
                <div className="contact-actions">
                  <a className="cta" href="mailto:rhutikbhoir@gmail.com">
                    Email me ↗
                  </a>
                  <CopyEmail />
                </div>
                <div className="social">
                  <a href="https://github.com/rhutik123">GitHub</a>
                  <a href="https://linkedin.com/in/rhutik-bhoir-b91442389">
                    LinkedIn
                  </a>
                  <a href="/Rhutik-Bhoir.pdf" download="Rhutik_Bhoir_Django_Developer_Resume.pdf">Résumé ↓</a>
                </div>
              </div>
              <a className="back" href="#hero">
                Back to top ↑
              </a>
            </section>
          </div>
        </div>
        <Courier />
        <div className="progress-track" aria-hidden="true" />
        <div className="leaves">
          <Art name="plants" />
          <Art name="plants" />
        </div>
      </main>
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
