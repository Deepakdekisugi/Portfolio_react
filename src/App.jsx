import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Globe2, Menu, X } from 'lucide-react'
import { Burst, Mark, Rays, SketchArrow, Stroke } from './components/Ink'
import { Contact, Resume, Socials } from './components/Contact'
import Work from './components/Work'
import Profile, { Skills } from './components/Profile'
import Achievements from './components/Achievements'

const sections = ['Home', 'Work', 'About', 'Achievements', 'Skills']
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true,
})

function LocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const id = setInterval(() => setTime(clock.format(new Date())), 10000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="location">
      <Globe2 size={19} />
      Bangalore, India
      <span className="time">{time} IST</span>
    </div>
  )
}

function Header() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const areas = [...sections, 'Contact'].map(name => document.getElementById(name.toLowerCase()))
    const update = () => {
      const current = areas.filter(area => area.getBoundingClientRect().top <= window.innerHeight * 0.4)
      setActive(current.at(-1)?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current.focus()
      }
    }
    function onOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
    }
  }, [open])

  return (
    <header ref={header} onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
      <div className="wrap navbar">
        <Mark />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'} ref={button} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
          {sections.map(name => (
            <a key={name} href={'#' + name.toLowerCase()}
              aria-current={active === name.toLowerCase() ? 'location' : undefined}>
              {name}<Stroke />
            </a>
          ))}
        </nav>
        <a href="#contact" className="pill dark">Let’s talk <ArrowUpRight size={20} /></a>
      </div>
    </header>
  )
}

function Intro() {
  return (
    <section id="home" className="wrap intro" aria-labelledby="name" tabIndex="-1">
      <div className="hero">
        <div className="hero-copy">
          <div className="hello"><Rays />Hey, I’m</div>
          <h1 id="name">Deepak<br />Kumar<span className="period">.</span></h1>
          <p className="lead">
            A <strong>Software Engineer<Stroke /></strong> building reliable backend systems and AI tools with Java and Spring Boot.
          </p>
          <div className="actions">
            <a className="pill accent" href="#work">View my work <ArrowDown size={21} strokeWidth={2.2} /></a>
            <Resume />
          </div>
        </div>
        <div className="portrait">
          <img src="/deepak.webp" width="1312" height="1199" fetchpriority="high" alt="Illustration of Deepak in headphones, coding with a coffee by his side." />
          <div className="annotation" aria-hidden="true">That’s me!<SketchArrow /></div>
        </div>
      </div>
      <div className="hero-foot">
        <Socials />
        <LocalTime />
      </div>
    </section>
  )
}

const tools = ['Java', 'Spring Boot', 'Kafka', 'Redis', 'PostgreSQL', 'AWS', 'Docker', 'React']

function TechStrip() {
  return (
    <div className="strip" aria-hidden="true">
      {[0, 1, 2].map(key => (
        <div key={key}>
          {tools.map(tool => <span key={tool}>{tool}<Burst /></span>)}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Header />
      <main>
        <Intro />
        <TechStrip />
        <Work />
        <Profile />
        <Achievements />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
