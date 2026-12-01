import { CakeSlice } from 'lucide-react'
import { Link } from 'react-router-dom'
import { bakery } from '../config/bakery'

export default function BrandLogo({ onClick, inverse = false, compact = false }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex shrink-0 items-center gap-3 rounded-2xl focus-visible:ring-2 focus-visible:ring-chocolate focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      aria-label={`${bakery.name} home`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 ${
          inverse ? 'bg-blush text-cocoa' : 'bg-cocoa text-cream'
        }`}
      >
        <CakeSlice size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-semibold tracking-tight sm:text-xl ${
            inverse ? 'text-cream' : 'text-cocoa'
          }`}
        >
          {bakery.name}
        </span>
        {!compact ? (
          <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${inverse ? 'text-blush/80' : 'text-taupe'}`}>
            {bakery.tagline}
          </span>
        ) : null}
      </span>
    </Link>
  )
}
