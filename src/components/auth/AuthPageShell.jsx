import { ChevronRight, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AuthPageShell({ eyebrow, title, description, breadcrumbLabel, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blush/70 via-cream to-cream pb-20 pt-24 sm:pb-24 sm:pt-32">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-peach/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-rose/25 blur-3xl" aria-hidden="true" />

      <div className="container-wide relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-semibold text-taupe">
          <Link to="/" className="transition hover:text-cocoa">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span className="text-cocoa">{breadcrumbLabel}</span>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-14">
          <div className="max-w-xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 text-4xl leading-[1.08] text-cocoa sm:text-5xl">{title}</h1>
            <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">{description}</p>

            <div className="surface mt-8 space-y-3 p-6">
              <div className="flex items-center gap-3 text-cocoa">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blush text-cocoa">
                  <ShieldCheck size={18} aria-hidden="true" />
                </span>
                <p className="font-display text-lg">Butter &amp; Blush Customer Account</p>
              </div>
              <ul className="space-y-2 pl-12 text-xs leading-relaxed text-taupe sm:text-sm">
                <li>Access your personal bakery dashboard and profile settings.</li>
                <li>Manage your verified email address, password, and active sessions.</li>
                <li>Protected authentication powered securely by Clerk.</li>
              </ul>
            </div>
          </div>

          <div className="flex w-full justify-center lg:justify-end">{children}</div>
        </div>
      </div>
    </section>
  )
}
