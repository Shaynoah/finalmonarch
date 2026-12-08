import { useState } from 'react'

export default function MediaFrame({ media, className = '', eager = false, decorative = false }) {
  const [failed, setFailed] = useState(false)
  const src = media?.src
  const showImage = src && !failed

  if (!showImage) {
    return (
      <span className={`mh-frame mh-frame-empty ${className}`} role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : media?.alt || 'Image coming soon'}>
        <span>{media?.alt || 'Image coming soon'}</span>
      </span>
    )
  }

  return (
    <img
      className={`mh-frame ${className}`}
      src={src}
      alt={decorative ? '' : media.alt || ''}
      style={{ objectPosition: media.position || 'center' }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
