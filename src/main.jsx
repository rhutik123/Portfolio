import { Courier } from './Courier'
import React, { useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/anton/latin-400.css'
import '@fontsource-variable/dm-sans'
import './style.css'
import './city.css'
import './districts.css'
import { Lab, Education, CityMap, HouseDetails, Roof } from './Districts'
import { Metro, Rooftop, Street, Machine, PosterArt, Seats } from './Scenery'
import { projects } from './projects'
import { useCamera, stops } from './camera'

const skills = [
  [
    'APIs & application logic',
    'Python · Django · Django REST Framework',
    'REST endpoints, authentication, permissions and validation',
  ],
  [
    'Data & persistence',
    'PostgreSQL · SQLite · Django ORM',
    'Relational models, queries and migrations',
  ],
  [
    'API testing',
    'Django TestCase · HTTPX · MockTransport',
    'Response assertions, failure cases and mocked requests',
  ],
]
const work = [
  [
    'Web development',
    'Contributed to backend features and integrated application components.',
  ],
  [
    'Reporting & automation',
    'Helped automate invoice generation, recurring reports and delivery assignments.',
  ],
  [
    'Testing & support',
    'Investigated application issues, supported deployment and maintained technical documentation.',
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
      <Landing />
      <div className="workshop">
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
            <PosterArt index={projects.indexOf(project)} />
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
      <h2>Selected work</h2>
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
      <div className="projection">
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
        <div className="world">
          <Architecture city={city} />
          <section className="hero" aria-label="Home">
            <div className="copy">
              <h1>
                Rhutik
                <br />
                Bhoir
              </h1>
              <p>
                Full-stack web developer
                <br />
                with a backend focus.
              </p>
              <span>Python, Django, React, and Next.js.</span>
              <a className="cta" href="#work">
                View my work <span>↗</span>
              </a>
              <a className="explore" href="#intro">
                Scroll to explore ↓
              </a>
            </div>
            <div className="antenna" aria-hidden="true">
              <i />
            </div>
            <Rooftop />
            <div className="portrait">
              <div className="breathing">
                <Art name="hero" className="person" />
                <Art name="hero" className="palm" />
              </div>
              <Landing />
            </div>
          </section>
          <section className="intro" aria-label="About">
            <Rooftop garden />
            <Art name="garden" />
            <Art name="tank" />
            <div className="copy">
              <h2>Hi, I’m Rhutik.</h2>
              <p>
                I like figuring out what happens behind a click. How does the
                data get there? Who can change it? What happens if the request
                fails?
              </p>
              <p>
                I build APIs with Django, test how they behave, and connect them
                to React and Next.js interfaces.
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
                in touch.
              </h2>
              <a className="cta" href="mailto:rhutikbhoir@gmail.com">
                Email me ↗
              </a>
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
