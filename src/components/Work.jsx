import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Github, LayoutGrid, List, X } from 'lucide-react'
import { projects } from '../data/projects'
import { Rays } from './Ink'

const featured = projects.filter(project => project.image)
const categories = ['All', ...new Set(projects.map(project => project.category))]

function ProjectReader({ list, initial, onDismiss }) {
  const [project, setProject] = useState(initial)
  const dialog = useRef(null)
  const close = useRef(null)
  const index = list.indexOf(project)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  useEffect(() => {
    close.current.focus({ preventScroll: true })
    dialog.current.scrollTop = 0
  }, [project])

  return (
    <dialog className="reader" ref={dialog} aria-labelledby="project-name"
      onCancel={onDismiss}
      onClick={event => { if (event.target === event.currentTarget) onDismiss() }}>
      <div className="reader-top">
        <span className="small-label">{project.category} / {project.context}</span>
        <button className="round" ref={close} aria-label="Close project" onClick={onDismiss}><X /></button>
      </div>
      <article>
        <h2 id="project-name" aria-live="polite">{project.name}</h2>
        <p className="project-intro">{project.intro}</p>
        {project.details.map(([heading, text]) => (
          <section key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </section>
        ))}
        <h3>Tools & technologies</h3>
        <ul className="stack">{project.stack.map(name => <li key={name}>{name}</li>)}</ul>
        <div className="reader-links">
          {project.source && <a className="text-link" href={project.source} target="_blank" rel="noopener noreferrer">
            Source <Github size={18} />
          </a>}
          {project.demo && <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">
            Live demo <ArrowUpRight size={19} />
          </a>}
          {list.length > 1 && <button className="pill dark" onClick={() => setProject(list[(index + 1) % list.length])}>
            Next project <ArrowRight size={18} />
          </button>}
        </div>
      </article>
    </dialog>
  )
}

function useProjectReader(list) {
  const [selected, setSelected] = useState(null)
  const trigger = useRef(null)

  function openProject(event, project) {
    trigger.current = event.currentTarget
    setSelected(project)
  }

  function dismiss() {
    setSelected(null)
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }))
  }

  const reader = selected && <ProjectReader list={list} initial={selected} onDismiss={dismiss} />
  return { openProject, reader }
}

const milestones = [
  {
    name: 'Chess Engine', date: 'June 2023',
    story: 'I turned the rules of chess into C code that generates legal moves and scores board positions.',
  },
  {
    name: 'Digit Prediction', date: 'September 2025',
    story: 'I trained a neural network in Python to recognize handwritten digits and connected it to a web demo.',
  },
  {
    name: 'Skillmate AI',
    story: 'I built a résumé editor and practice quizzes so candidates can prepare for interviews and track their progress.',
  },
  {
    name: 'AskMyPdf',
    story: 'I used LangChain4j to find passages in a PDF and send them to Gemini with the reader’s question.',
  },
].map(entry => ({ ...entry, project: projects.find(item => item.name === entry.name) }))

const milestoneProjects = milestones.map(entry => entry.project)

export function ProjectMilestones() {
  const { openProject, reader } = useProjectReader(milestoneProjects)
  return (
    <section className="milestones" aria-labelledby="milestones-title">
      <h3 id="milestones-title">Project milestones</h3>
      <ol>
        {milestones.map(({ project, date, story }) => (
          <li key={project.name}>
            <div className="small-label">{date ?? project.context}</div>
            <h4>
              <button type="button" aria-haspopup="dialog" onClick={event => openProject(event, project)}>
                {project.name} <ArrowUpRight size={19} />
              </button>
            </h4>
            <p>{story}</p>
          </li>
        ))}
      </ol>
      {reader}
    </section>
  )
}

export default function Work() {
  const [all, setAll] = useState(false)
  const [filter, setFilter] = useState('All')
  const list = !all ? featured : projects.filter(item => filter === 'All' || filter === item.category)
  const { openProject, reader } = useProjectReader(list)
  const work = useRef(null)

  return (
    <section id="work" className="wrap section work" ref={work} tabIndex="-1" aria-labelledby="work-title">
      <div className="work-head">
        <h2 id="work-title">{all ? 'All projects' : 'Selected work'}<Rays /></h2>
        <button className="text-link view-mode" onClick={() => {
          setFilter('All')
          setAll(!all)
          if (work.current.getBoundingClientRect().top < 0) work.current.scrollIntoView()
        }}>
          {all ? <>Selected work <LayoutGrid size={19} /></> : <>All projects ({projects.length}) <List size={21} /></>}
        </button>
      </div>
      {all ? (
        <>
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map(name => (
              <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
            ))}
          </div>
          <div className="index-list" aria-live="polite">
            {list.map(item => (
              <button key={item.name} aria-haspopup="dialog" onClick={event => openProject(event, item)}>
                <span className="small-label">{item.category}</span>
                <span className="project-name">{item.name}</span>
                <span className="summary">{item.summary}</span>
                <ArrowUpRight />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="features">
          {list.map(item => (
            <button key={item.name} className="feature" aria-haspopup="dialog" onClick={event => openProject(event, item)}>
              <span className="cover"><img src={item.image} loading="lazy" alt="" width="1080" height="720" /></span>
              <span className="project-name">{item.name} <ArrowUpRight /></span>
              <span className="summary">{item.summary}</span>
            </button>
          ))}
        </div>
      )}
      {reader}
    </section>
  )
}
