export function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return <div className={`section-heading align-${align}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p className="section-copy">{text}</p>}</div>
}