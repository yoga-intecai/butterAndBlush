import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush/70 via-cream to-cream pb-14 pt-28 sm:pb-20 sm:pt-36">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-peach/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-rose/25 blur-3xl" aria-hidden="true" />
      <div className="container-wide relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-semibold text-taupe">
          <Link to="/" className="transition hover:text-cocoa">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-cocoa">{title}</span>
        </nav>
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-4xl leading-[1.08] text-cocoa sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-taupe sm:text-base">{description}</p>
          {children}
        </Reveal>
      </div>
    </section>
  )
}
