export function Burst({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 50 50" aria-hidden="true" fill="currentColor">
      <path d="M21 0h8v15L40 4l6 6-11 11h15v8H35l11 11-6 6-11-11v15h-8V35L10 46l-6-6 11-11H0v-8h15L4 10l6-6 11 11z" />
    </svg>
  )
}

export function Mark() {
  return (
    <a className="mark" href="#home" aria-label="Deepak Kumar home">
      <svg aria-hidden="true" viewBox="0 0 82 48" fill="currentColor">
        <path fillRule="evenodd" d="M24.8 2H36v43H25v-4.4c-2.1 3.3-6.2 5.2-10.4 5.2C6.2 45.8.5 39 .5 29S6.2 12 14.6 12c4.3 0 7.9 1.7 10.2 4.8V2ZM18.3 21.1c-4 0-6.6 3.1-6.6 7.9 0 4.6 2.6 7.8 6.6 7.8 4.1 0 6.9-3.2 6.9-7.8s-2.8-7.9-6.9-7.9Z"/>
        <path d="M38 2h11.3v22.7L59 13.1h13.4l-12.1 13L73.2 45H59.7l-7.2-11.5-3.2 3.4V45H38z"/>
      </svg>
      <Burst />
    </a>
  )
}

export function Stroke() {
  return (
    <svg className="stroke" aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" fill="currentColor">
      <path d="M1 8C30 2 109-3 177 3q19 1 22 5c-4 1-13-1-19 0C120 4 57 9 9 11Q-2 12 1 8Z" />
    </svg>
  )
}

export function Rays() {
  return (
    <svg className="rays" viewBox="0 0 38 38" fill="currentColor" aria-hidden="true">
      <path d="M29 21C27 19 22 4 24 2q3-3 5 1c1 4 3 18 1 19ZM21 26C17 25 1 15 3 12q1-4 5-1c5 3 18 16 13 15ZM17 34q-6-3-15-3c-3 1-2 5 1 5 13 0 17-1 14-2Z"/>
    </svg>
  )
}

export function SketchArrow() {
  return (
    <svg className="sketch-arrow" aria-hidden="true" viewBox="0 0 110 64" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <path pathLength="1" d="M3 8c12 28 56 29 61 12C69 2 44 4 46 21c2 19 22 32 56 26"/>
      <path pathLength="1" d="m89 38 16 8-12 13"/>
    </svg>
  )
}
