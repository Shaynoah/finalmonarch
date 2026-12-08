export default function SectionHeading({ title, text, id }) {
  return (
    <header className="mh-heading">
      <h2 id={id}>{title}</h2>
      {text ? <p>{text}</p> : null}
    </header>
  )
}
