import { Link } from 'react-router-dom'

function RichText({ text }) {
  const parts = []
  const pattern = /\[([^\]]+)]\(([^)]+)\)/g
  let last = 0
  let match = pattern.exec(text)
  let key = 0
  while (match) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const label = match[1]
    const href = match[2]
    if (href.startsWith('/')) {
      parts.push(
        <Link key={key} to={href}>
          {label}
        </Link>,
      )
    } else {
      parts.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      )
    }
    key += 1
    last = match.index + match[0].length
    match = pattern.exec(text)
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export default function BlogBody({ blocks }) {
  return blocks.map((block, index) => {
    const key = `${block.type}-${index}`
    if (block.type === 'h2') return <h2 key={key}>{block.text}</h2>
    if (block.type === 'h3') return <h3 key={key}>{block.text}</h3>
    if (block.type === 'quote') {
      return (
        <blockquote className="bl-quote" key={key}>
          <p>{block.text}</p>
        </blockquote>
      )
    }
    if (block.type === 'ul') {
      return (
        <ul key={key}>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )
    }
    if (block.type === 'image') {
      return (
        <figure className="bl-figure" key={key}>
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      )
    }
    return (
      <p key={key}>
        <RichText text={block.text} />
      </p>
    )
  })
}
