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
import { projects } from './projects'
import { useCamera, stops } from './camera'

const skills = [
  [
    'REST APIs & application logic',
    'Python · Django · Django REST Framework',
    'Authentication, permissions and validation',
  ],
  [
    'Data & persistence',
    'PostgreSQL · SQLite · Django ORM',
    'Relational models, queries and migrations',
  ],
  [
    'API testing & automation',
    'Django TestCase · HTTPX · MockTransport',
    'JSON assertions, failure cases and mock responses',
  ],
]
const work = [
  [
    'Web development',
    'I implemented backend features and connected components in web applications.',
  ],
  [
    'Reporting & automation',
    'I helped automate invoices and recurring reports, and organised dispatch data for daily reporting.',
  ],
  [
    'Testing & support',
    'I debugged issues for internal users, supported deployments and documented fixes.',
  ],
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
        RB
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
            <strong>React · Next.js · JavaScript</strong>
            <p>HTML, CSS and API integration</p>
          </div>
          <div>
            <h3>AI integrations</h3>
            <strong>Gemini API · Structured outputs</strong>
            <p>Document extraction and summaries</p>
          </div>
          <Art name="tools" />
        </div>
        <div className="bench">
          <b>Workflow</b> Git · GitHub · Docker · Debugging · Technical
          documentation
        </div>
      </div>
    </>
  )
}
function CaseStudy({ project, onClose }) {
  const ref = useRef(null)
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
          {project.sample && <span>Sample case study</span>}
        </div>
        <h2 id="case-title">{project.title}</h2>
        <strong>{project.stack}</strong>
        <div className="details">
          <div>
            <h3>Problem</h3>
            <p>{project.problem}</p>
            <h3>{project.sample ? 'Proposed features' : 'What I built'}</h3>
            <p>{project.contribution}</p>
            <h3>Backend decision</h3>
            <p>{project.decision}</p>
          </div>
          <aside>
            {project.screenshots?.length ? (
              project.screenshots.map(({ src, alt }) => (
                <img key={src} src={src} alt={alt} />
              ))
            ) : (
              <PosterArt index={projects.indexOf(project)} />
            )}
            <h3>Architecture</h3>
            <div className="flow">
              {project.flow.map((step) => (
                <b key={step}>{step}</b>
              ))}
            </div>
            {project.demo && <a href={project.demo}>View demo ↗</a>}{' '}
            {project.code && <a href={project.code}>View code ↗</a>}
          </aside>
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
      <h2>
        Selected <em>work</em>
      </h2>
      <div className="posters">
        {projects.map((project, index) => (
          <button
            className="poster"
            key={project.title}
            onClick={(e) => openProject(e, project)}
          >
            <span className="symbol" aria-hidden="true">
              <PosterArt index={index} />
            </span>
            {project.sample && <small>Sample project</small>}
            <b>{project.title}</b>
            <span>View project ↗</span>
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

function App() {
  const { active: current, city } = useCamera()
  const [map, setMap] = useState(false)
  const showMap = () => setMap(true)
  const [lighting, setLighting] = useState('Auto')
  const [rain, toggleRain] = useState(false)
  const [sound, setSound] = useState(false)
  const audio = useRef(null)
  function toggleSound() {
    if (!sound) {
      audio.current ??= new AudioContext()
      audio.current.resume()
    }
    setSound(!sound)
  }
  useLayoutEffect(() => {
    if (!sound) return
    const ctx = audio.current
    const gain = ctx.createGain()
    gain.connect(ctx.destination)
    gain.gain.setValueAtTime(0.035, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.72)
    for (const hz of [330, 495, 660]) {
      const note = ctx.createOscillator()
      note.frequency.value = hz * (current % 2 ? 1.125 : 1)
      note.connect(gain)
      note.start()
      note.stop(ctx.currentTime + 0.75)
    }
    return () => gain.disconnect()
  }, [current, sound])
  useLayoutEffect(() => () => audio.current?.close(), [])
  return (
    <>
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'absolute' }}
      >
        <defs>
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
      {map && (
        <CityMap
          lighting={lighting}
          switchLight={() =>
            setLighting({ Auto: 'Day', Day: 'Night', Night: 'Auto' }[lighting])
          }
          rain={rain}
          toggleRain={() => toggleRain(!rain)}
          sound={sound}
          toggleSound={toggleSound}
          current={current}
          onClose={() => setMap(false)}
        />
      )}
      <div className="timeline" aria-hidden="true">
        {stops.map((s) => (
          <div key={s.id} id={s.id} />
        ))}
      </div>
      <main data-light={lighting} data-stop={stops[current].id}>
        <div className="distance" aria-hidden="true" />
        <div className="skyline" />
        {rain && <div className="rain" aria-hidden="true" />}
        <div className="clouds">
          <i />
          <i />
          <i />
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
                  Full-stack developer <em>· Backend focused</em>
                </p>
                <span>
                  I build APIs and automation tools with Python, Django and
                  React.
                </span>
                <div className="hero-actions">
                  <a className="cta" href="#work">
                    View my work <span>↗</span>
                  </a>
                  <a className="try" href="#lab">
                    Try API demo ↗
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
                  I like figuring out what happens behind a click. How does the
                  data get there? Who can change it? What happens if the request
                  fails?
                </p>
                <p>
                  At Technosistem, I worked on the backend of web applications
                  and helped automate invoices, reports and delivery
                  assignments.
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
              <h3>Junior Technology Developer Intern</h3>
              <p>
                Technosistem Pvt. Ltd. <br />
                Nov 2025 – Apr 2026
              </p>
              <div className="route">
                {work.map(([name, detail]) => (
                  <div key={name}>
                    <h4>{name}</h4>
                    <p>{detail}</p>
                  </div>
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
                  Let’s get
                  <br />
                  in <em>touch.</em>
                </h2>
                <a className="cta" href="mailto:rhutikbhoir@gmail.com">
                  Email me ↗
                </a>
                <CopyEmail />
                <div className="social">
                  <a href="https://github.com/rhutik123">GitHub</a>
                  <a href="https://linkedin.com/in/rhutik-bhoir-b91442389">
                    LinkedIn
                  </a>
                  <a href="/Rhutik-Bhoir.pdf">Résumé</a>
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
