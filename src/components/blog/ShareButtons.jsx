import { useEffect, useRef, useState } from 'react'
import { shareLinks } from '../../lib/blogView'

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3a9 9 0 0 0-7.7 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Zm5 12.4c-.2.6-1.2 1.1-1.6 1.1-.4 0-.9.2-3.1-.8-2.6-1.2-4.2-3.8-4.3-4-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.7 2 .8 2.1.1.2.1.3 0 .5l-.3.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.8 1.1 2.1 1.3.3.1.4.1.6-.1l.4-.5c.2-.2.3-.2.6-.1.2.1 1.6.8 1.8.9.3.1.4.2.5.3.1.3 0 .8-.2 1.2Z"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.5 9H4V20h2.5V9ZM5.2 4A1.6 1.6 0 1 0 5.2 7.2 1.6 1.6 0 0 0 5.2 4ZM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6a2.2 2.2 0 0 0-2 1.5c-.1.3-.1.7-.1 1.1V20H11V9h2.4v1.5a3.2 3.2 0 0 1 2.9-1.6c2.1 0 3.7 1.4 3.7 4.4V20Z"
      />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.7 10.3 21.4 3h-1.6l-5.8 6.4L9.3 3H3.5l7 10L3.5 21h1.6l6.2-6.8L14.7 21h5.8l-7.3-10.7Zm-2.2 2.4-.7-1-5.7-7.8h2.4l4.6 6.3.7 1 6 8.2h-2.4l-4.9-6.7Z"
      />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M10 14a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11 5.8M14 10a5 5 0 0 0-7.1 0L4.1 12.8a5 5 0 0 0 7.1 7.1L13 18.2"
      />
    </svg>
  )
}

export default function ShareButtons({ title, url }) {
  const links = shareLinks(title, url)
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="bl-share">
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp">
        <WhatsAppIcon />
      </a>
      <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
        <LinkedInIcon />
      </a>
      <a href={links.x} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
        <XIcon />
      </a>
      <button type="button" onClick={copy} aria-label="Copy link">
        <LinkIcon />
      </button>
      <p className="bl-copied" role="status">
        {copied ? 'Link copied' : ''}
      </p>
    </div>
  )
}
