import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BadgeCheck, BrainCircuit, ChartColumn, CodeXml, Database,
  Terminal, X,
} from 'lucide-react'
import { Burst, Rays, SketchArrow, Stroke } from './Ink'
import './achievements.css'

// The artwork is a transparent 3 × 2 sheet, indexed from the top left.
const trophies = {
  cup: '0% 0%', lightning: '50% 0%', computer: '100% 0%',
  rocket: '0% 100%', diamond: '50% 100%', medal: '100% 100%',
}

const wins = [
  { event: 'SivaTech', year: 2023, art: 'cup', note: 'My first SivaTech win. Two years later, I won it again.' },
  { event: 'IT Utsav', year: 2024, art: 'computer', note: 'The first of two consecutive wins at IT Utsav.' },
  { event: 'Code Hunt', year: 2024, art: 'medal', note: 'One of my three wins in 2024, alongside IT Utsav and Smart India Hackathon.' },
  { event: 'Smart India Hackathon', year: 2024, art: 'rocket', note: 'Three hackathon wins in a year made 2024 my busiest year on the podium.' },
  { event: 'SivaTech', year: 2025, art: 'diamond', note: 'A second win at SivaTech after my first in 2023.' },
  { event: 'IT Utsav', year: 2025, art: 'lightning', note: 'Back-to-back wins at IT Utsav in 2024 and 2025.' },
]

const certifications = [
  {
    name: 'Introduction to AI', Icon: BrainCircuit, color: '#ffc64c',
    question: 'How does a model read handwriting?',
    example: 'For Digit Prediction, I trained a neural network on handwritten numbers. Given a new image, the model picks the most likely digit from zero to nine.',
  },
  {
    name: 'Claude Code', Icon: Terminal, color: '#ffa786',
    question: 'Where should a code review start?',
    example: 'For a change to an order service, I’d ask Claude Code to trace the request and flag missing tests. Then I’d check the diff and run the tests myself.',
  },
  {
    name: 'Full-stack development', Icon: CodeXml, color: '#99ceee',
    question: 'What happens after an upload?',
    example: 'In AskMyPdf, a reader uploads a document and asks a question. A Spring Boot service finds relevant passages and sends them to Gemini to answer the reader.',
  },
  {
    name: 'Data analytics', Icon: ChartColumn, color: '#ffc64c',
    question: 'Which topic needs more practice?',
    example: 'In Skillmate AI, I used Recharts to show quiz results across attempts. Comparing scores over time helps candidates choose what to study next.',
  },
  {
    name: 'SQL', Icon: Database, color: '#99ceee',
    question: 'Why is this endpoint slow?',
    example: 'On Panasonic’s commerce platform, I tuned queries and added indexes. Together with Redis caching, those changes improved API responsiveness by 30% on frequently read endpoints.',
  },
]

function TrophyArt({ art }) {
  return <span className="trophy-art" aria-hidden="true" style={{ backgroundPosition: trophies[art] }} />
}

function WinnerTicket({ initial, onClose }) {
  const [index, setIndex] = useState(initial)
  const dialog = useRef(null)
  const touch = useRef(null)
  const win = wins[index]

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  function move(delta) {
    setIndex(current => (current + delta + wins.length) % wins.length)
  }

  function onSwipe(event) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      move(dx < 0 ? 1 : -1)
    }
  }

  return (
    <dialog className="win-viewer" ref={dialog} aria-labelledby="ticket-title ticket-year"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault()
          move(event.key === 'ArrowRight' ? 1 : -1)
        }
      }}>
      <div className="ticket-wrap">
        <button className="round ticket-close" onClick={onClose} aria-label="Close ticket"><X /></button>
        <div aria-live="polite" aria-atomic="true"
          onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
          onTouchEnd={onSwipe} onTouchCancel={() => { touch.current = null }}>
          <article className="ticket" key={index} data-art={win.art}>
            <div className="ticket-art"><TrophyArt art={win.art} /></div>
            <div className="ticket-body">
              <div className="small-label"><Burst /> Hackathon winner</div>
              <h3 id="ticket-title">{win.event}</h3>
              <p>{win.note}</p>
              <strong>Deepak Kumar</strong>
            </div>
            <div className="ticket-stub"><span id="ticket-year">{win.year}</span></div>
          </article>
        </div>
        <div className="ticket-controls">
          <button className="round" onClick={() => move(-1)} aria-label="Previous win"><ArrowLeft /></button>
          <span>Win {String(index + 1).padStart(2, '0')} / {String(wins.length).padStart(2, '0')}</span>
          <button className="round" onClick={() => move(1)} aria-label="Next win"><ArrowRight /></button>
        </div>
      </div>
    </dialog>
  )
}

function TrophyShelf() {
  const [selected, setSelected] = useState(null)
  const trigger = useRef(null)
  function close() {
    setSelected(null)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }
  return (
    <>
      <div className="awards-heading">
        <h2 id="awards-title">Achievements<Burst /></h2>
        <h3>{wins.length} hackathon wins!<SketchArrow /></h3>
      </div>
      <ul className="trophy-shelf">
        {wins.map((win, index) => (
          <li key={win.event + win.year}>
            <button type="button" aria-haspopup="dialog"
              aria-label={win.event + ' ' + win.year}
              title={'Open ' + win.event + ' ' + win.year + ' ticket'}
              onClick={event => { trigger.current = event.currentTarget; setSelected(index) }}>
              <span className="trophy-stand"><TrophyArt art={win.art} /><Rays /></span>
              <span className="trophy-year">{win.year}<Stroke /></span>
              <span className="trophy-name">{win.event}</span>
            </button>
          </li>
        ))}
      </ul>
      {selected !== null && <WinnerTicket initial={selected} onClose={close} />}
    </>
  )
}

function Certifications() {
  const [active, setActive] = useState(0)
  const list = useRef(null)
  const notes = useRef(null)

  function select(index) {
    setActive(index)
    if (window.matchMedia('(max-width: 720px)').matches) {
      requestAnimationFrame(() => notes.current?.scrollIntoView({ block: 'nearest' }))
    }
  }

  function navigate(event) {
    const count = certifications.length
    const targets = {
      ArrowDown: (active + 1) % count, ArrowUp: (active - 1 + count) % count,
      Home: 0, End: count - 1,
    }
    const index = targets[event.key]
    if (index === undefined) return
    event.preventDefault()
    list.current.children[index].focus()
    select(index)
  }

  return (
    <section className="certs" aria-labelledby="certs-title">
      <div>
        <h3 id="certs-title">Certifications<Stroke /></h3>
        <div role="tablist" aria-labelledby="certs-title" aria-orientation="vertical" ref={list} onKeyDown={navigate}>
          {certifications.map(({ name, Icon }, i) => (
            <button key={name} id={'cert-' + i} role="tab" type="button"
              aria-selected={active === i} aria-controls={'note-' + i} tabIndex={active === i ? 0 : -1}
              onClick={() => select(i)}>
              <Icon aria-hidden="true" size={22} />{name}<ArrowRight aria-hidden="true" size={21} />
            </button>
          ))}
        </div>
      </div>
      <div className="note-stack" ref={notes}>
        {certifications.map(({ name, question, example, color }, i) => (
          <div key={name} role="tabpanel" id={'note-' + i} aria-labelledby={'cert-' + i}
            hidden={active !== i} tabIndex={0} className="cert-note" style={{ '--tab-color': color }}>
            <div className="note-label"><BadgeCheck aria-hidden="true" />{name}</div>
            <h4>{question}</h4>
            <p>{example}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="wrap section awards" tabIndex="-1" aria-labelledby="awards-title">
      <TrophyShelf />
      <Certifications />
    </section>
  )
}
