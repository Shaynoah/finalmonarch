function Shape(props) {
  return (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      {...props}
    />
  )
}

function Ring(props) {
  return (
    <circle
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      vectorEffect="non-scaling-stroke"
      {...props}
    />
  )
}

const paths = {
  car: (
    <>
      <Shape d="M12 38v-6c0-3 3-6 7-6h8l6-8h12l6 8h5c3 0 4 3 4 6v6" />
      <Shape d="M8 38h48" />
      <Ring cx="20" cy="44" r="5" />
      <Ring cx="46" cy="44" r="5" />
    </>
  ),
  motorcycle: (
    <>
      <Ring cx="16" cy="44" r="8" />
      <Ring cx="48" cy="44" r="8" />
      <Shape d="M16 44h14l8-16h12" />
      <Shape d="M30 44 40 28" />
      <Shape d="M24 26h12" />
    </>
  ),
  heart: <Shape d="M32 52C18 40 10 32 10 22a12 12 0 0 1 22-6 12 12 0 0 1 22 6c0 10-8 18-22 30Z" />,
  flame: (
    <>
      <Shape d="M32 8c2 12 14 14 14 28 0 10-6 18-14 18S18 46 18 36c0-8 6-10 8-16 2 4 4 2 6-12Z" />
      <Shape d="M32 52c0-8-4-12-4-18 0-4 4-6 4-10" />
    </>
  ),
  document: (
    <>
      <Shape d="M18 8h20l12 12v36H18Z" />
      <Shape d="M38 8v12h12" />
      <Shape d="M26 32h16" />
      <Shape d="M26 40h16" />
      <Shape d="M26 48h10" />
    </>
  ),
  story: <Shape d="M12 14h40v26H28L18 52V40H12Z" />,
  news: (
    <>
      <Shape d="M14 12h36v40H14Z" />
      <Shape d="M22 22h20" />
      <Shape d="M22 30h20" />
      <Shape d="M22 38h12" />
    </>
  ),
  community: (
    <>
      <Ring cx="32" cy="20" r="6" />
      <Ring cx="16" cy="24" r="5" />
      <Ring cx="48" cy="24" r="5" />
      <Shape d="M22 52c0-8 20-8 20 0" />
      <Shape d="M8 52c0-7 14-7 16 0" />
      <Shape d="M40 52c2-7 16-7 16 0" />
    </>
  ),
}

export function TopicIcon({ name, size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {paths[name] || paths.document}
    </svg>
  )
}

export function CrownIcon() {
  return (
    <svg className="bl-crown" viewBox="0 0 64 64" aria-hidden="true">
      <Shape d="M10 46 16 22l10 12 6-20 6 20 10-12 6 24Z" />
      <Shape d="M12 52h40" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M4 10.5 8 14.5 16 6"
        fill="none"
        stroke="#0E4A33"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
