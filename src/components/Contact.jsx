import { useState, useRef, useEffect } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react'
import { Burst, Mark } from './Ink'

const email = 'kumardeepakcse22@gmail.com'
const social = [
  { name: 'GitHub', link: 'https://github.com/Deepakdekisugi', Icon: Github },
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/deepak-kumar4/', Icon: Linkedin },
  { name: 'Email Deepak', link: 'mailto:' + email, Icon: Mail },
]

export function Resume() {
  return (
    <a className="text-link resume" href="/resume.pdf" download="Deepak-Kumar-Resume.pdf">
      Résumé <Download size={19} strokeWidth={2.25} />
    </a>
  )
}

export function Socials() {
  return (
    <div className="socials">
      {social.map(({ name, link, Icon }) => (
        <a key={name} href={link} target={link.startsWith('https') ? '_blank' : undefined}
          rel="noopener noreferrer" aria-label={name} title={name}>
          <Icon size={23} strokeWidth={2.1} />
        </a>
      ))}
    </div>
  )
}

export function Contact() {
  const emailLink = useRef(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const timeout = setTimeout(() => setMessage(''), 2800)
    return () => clearTimeout(timeout)
  }, [message])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(emailLink.current)
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      setMessage('Email selected. Copy it from your browser.')
    }
  }

  return (
    <footer id="contact" tabIndex="-1">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>Let’s talk<Burst /></h2>
            <div className="email-row">
              <a href={'mailto:' + email} ref={emailLink}>{email}</a>
              <button type="button" className="round" onClick={copyEmail} title="Copy email address" aria-label="Copy email address">
                {message === 'Email copied' ? <Check /> : <Copy />}
              </button>
              <span role="status">{message}</span>
            </div>
          </div>
          <div className="contact-links">
            {social.slice(0, 2).map(({ name, link }) => (
              <a className="text-link" key={name} href={link} target="_blank" rel="noopener noreferrer">
                {name} <ArrowUpRight size={19} />
              </a>
            ))}
            <Resume />
          </div>
        </div>
        <div className="footer-bar">
          <Mark />
          <small>© {new Date().getFullYear()} Deepak Kumar</small>
          <a href="#home">Back to top <ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  )
}
