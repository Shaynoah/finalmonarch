import { Link } from 'react-router-dom'

function RichText({ text }) {
  const parts = []
  const pattern = /\[([^\]]+)]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let match = pattern.exec(text)
  let key = 0
  while (match) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    if (match[3] !== undefined) {
      parts.push(<strong key={key}>{match[3]}</strong>)
    } else {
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
    }
    key += 1
    last = match.index + match[0].length
    match = pattern.exec(text)
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

function Figure({ block }) {
  const className = block.frame === 'portrait' ? 'bl-figure bl-figure-portrait' : 'bl-figure'
  return (
    <figure className={className}>
      <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
      {block.caption ? <figcaption>{block.caption}</figcaption> : null}
    </figure>
  )
}

function BlockView({ block }) {
  if (block.type === 'h2') return <h2>{block.text}</h2>
  if (block.type === 'h3') return <h3>{block.text}</h3>
  if (block.type === 'quote') {
    return (
      <blockquote className="bl-quote">
        <p>{block.text}</p>
      </blockquote>
    )
  }
  if (block.type === 'ul') {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    )
  }
  if (block.type === 'image') return <Figure block={block} />
  return (
    <p>
      <RichText text={block.text} />
    </p>
  )
}

function isSectionBreak(block) {
  return block.type === 'h2' || block.type === 'h3' || block.type === 'image'
}

export default function BlogBody({ blocks }) {
  const nodes = []
  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index]
    if (block.type === 'image') {
      const grouped = []
      let cursor = index + 1
      while (cursor < blocks.length && !isSectionBreak(blocks[cursor])) {
        grouped.push(blocks[cursor])
        cursor += 1
      }
      if (grouped.length > 0) {
        nodes.push(
          <div className="bl-beside" key={`beside-${index}`}>
            <div className="bl-beside-copy">
              {grouped.map((item, offset) => (
                <BlockView block={item} key={`${item.type}-${index + 1 + offset}`} />
              ))}
            </div>
            <Figure block={block} />
          </div>,
        )
        index = cursor - 1
        continue
      }
    }
    nodes.push(<BlockView block={block} key={`${block.type}-${index}`} />)
  }
  return nodes
}
