export default function SectionHeading({ eyebrow, title, description, align = 'center', className = '' }) {
  const alignment = align === 'left' ? 'text-left' : 'mx-auto text-center'

  return (
    <div className={`${alignment} max-w-2xl ${className}`.trim()}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-4 text-3xl leading-tight text-cocoa sm:text-4xl lg:text-[2.9rem]">{title}</h2>
      {description ? <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">{description}</p> : null}
    </div>
  )
}
