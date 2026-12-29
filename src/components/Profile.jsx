import { Blocks, BrainCircuit, CodeXml, Database, Plus, Cloud, Terminal } from 'lucide-react'
import { Burst, Stroke } from './Ink'
import { Resume } from './Contact'
import { ProjectMilestones } from './Work'

const skills = [
  {
    name: 'Backend engineering', Icon: Blocks,
    description: 'I design REST APIs, set up authentication and define how services handle invalid requests and failures.',
    tools: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'JWT', 'Hibernate', 'Spring Data JPA', 'Microservices'],
  },
  {
    name: 'Data & messaging', Icon: Database,
    description: 'I tune queries and indexes, cache frequent reads and build Kafka consumers that can safely process retries.',
    tools: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Apache Kafka', 'SQL'],
  },
  {
    name: 'AI applications', Icon: BrainCircuit,
    description: 'I connect language models to document search, résumé writing and interview practice tools.',
    tools: ['LangChain4j', 'Gemini', 'PDF parsing', 'Document chunking', 'Semantic retrieval', 'Python'],
  },
  {
    name: 'Frontend development', Icon: CodeXml,
    description: 'I build responsive interfaces, connect them to APIs and test them across screen sizes and browsers.',
    tools: ['React', 'JavaScript', 'TypeScript', 'Next.js', 'HTML', 'CSS', 'Redux', 'Tailwind CSS'],
  },
  {
    name: 'Cloud, testing & delivery', Icon: Cloud,
    description: 'I package services, support releases on AWS, write tests and investigate production issues with logs and SQL.',
    tools: ['Docker', 'AWS EC2', 'Jenkins', 'Maven', 'Git', 'JUnit 5', 'Mockito', 'Logback', 'SonarQube', 'Postman', 'OpenAPI'],
  },
  {
    name: 'Programming fundamentals', Icon: Terminal,
    description: 'My early work in C taught me to think about data structures, search algorithms and the cost of each operation.',
    tools: ['C', 'C++', 'Python', 'Bash', 'Data structures', 'Algorithms', 'Object-oriented design', 'System design'],
  },
]

function Sticker() {
  return (
    <svg className="sticker" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <path id="rim" d="M80 80m-56 0a56 56 0 1 1 112 0a56 56 0 1 1 -112 0" />
      </defs>
      <circle cx="80" cy="80" r="78" fill="#ffc644" stroke="currentColor" strokeWidth="2.5"/>
      <text fontSize="16" fontWeight="900" fill="currentColor" letterSpacing="2.3">
        <textPath href="#rim" textLength="350">HELLO WORLD ✦ HELLO WORLD ✦ </textPath>
      </text>
      <circle cx="80" cy="80" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
      <ellipse cx="65" cy="69" rx="5" ry="12" fill="currentColor"/>
      <ellipse cx="95" cy="69" rx="5" ry="12" fill="currentColor"/>
      <path d="M51 89c12 31 47 31 58 0M46 91l9-5m50 0 9 5" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function Profile() {
  return (
    <section id="about" className="wrap section split" tabIndex="-1" aria-labelledby="about-title">
      <div className="bio">
        <h2 id="about-title">About <span>me<Stroke /></span></h2>
        <p>I’m Deepak, a software engineer based in Bangalore, India. One of my first projects was a chess engine in C. Even a simple pawn move got interesting when I had to check whether it would leave the king exposed.</p>
        <p>Building websites in React made me curious about what happens after someone clicks “Place order.” That curiosity led me to Java and Spring Boot.</p>
        <p>Today, that’s exactly the problem I work on. If an order message arrives twice, the stock count should still change only once. I design Kafka consumers to handle those retries and test the cases that are easy to miss.</p>
        <p>Outside work, I’m exploring how AI can help people find answers in long documents and practice for interviews.</p>
        <Resume />
      </div>
      <div className="timeline">
        <h3>Experience & education</h3>
        <article>
          <div className="small-label">June 2024 – Present</div>
          <h4>Software Engineer</h4>
          <p>TapQwik Software Private Limited</p>
          <p>I design Java and Spring Boot APIs for Panasonic’s product catalog, order tracking and inventory updates. I also investigate production issues and support releases to AWS through Jenkins.</p>
          <ul className="highlights">
            <li>Improved API responsiveness by <strong>30%</strong> on frequently read endpoints with Redis caching, database indexes and faster SQL queries.</li>
            <li>Maintained <strong>over 85% unit test coverage</strong> on critical services with JUnit 5 and Mockito.</li>
          </ul>
        </article>
        <article>
          <div className="small-label">December 2023 – June 2024</div>
          <h4>Frontend Web Developer Intern</h4>
          <p>Nirvana Studios</p>
          <p>I built the studio’s website in React, from the navigation to the pages showcasing its games, services and team. I created reusable layouts, optimized images and fixed rendering issues across desktop and mobile browsers.</p>
        </article>
        <article>
          <div className="small-label">Education</div>
          <h4>B.Tech in Computer Science & Engineering</h4>
          <p>Shivalik College of Engineering, Dehradun</p>
          <p>My degree through Uttarakhand Technical University introduced me to data structures, algorithms and database design. I still draw on that foundation when choosing an index or tracing a slow query.</p>
        </article>
      </div>
      <ProjectMilestones />
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="wrap section split" tabIndex="-1" aria-labelledby="skills-title">
      <div className="skill-heading">
        <h2 id="skills-title">Skills<Burst /></h2>
        <Sticker />
      </div>
      <div className="skills-list">
        {skills.map(({ name, Icon, description, tools }, index) => (
          <details key={name} open={index === 0}>
            <summary><Icon strokeWidth={1.8} /><h3>{name}</h3><Plus /></summary>
            <div>
              <p>{description}</p>
              <ul className="stack">{tools.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
