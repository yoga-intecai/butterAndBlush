import { Camera, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { bakery } from '../config/bakery'
import BrandLogo from './BrandLogo'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Our Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="mt-24 bg-cocoa text-cream">
      <div className="container-wide py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <BrandLogo inverse />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              Small-batch cakes, cookies and desserts baked from a warm little kitchen. Made fresh, packed with care and
              always made with love.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={bakery.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-rose hover:bg-rose/15 hover:text-cream"
                aria-label={`Instagram: ${bakery.instagramHandle}`}
              >
                <Camera size={18} aria-hidden="true" />
              </a>
              <a
                href={`tel:${bakery.phoneDisplay.replace(/\s/g, '')}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-rose hover:bg-rose/15 hover:text-cream"
                aria-label={`Call ${bakery.phoneDisplay}`}
              >
                <Phone size={18} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${bakery.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition hover:border-rose hover:bg-rose/15 hover:text-cream"
                aria-label={`Email ${bakery.email}`}
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-lg text-cream">Explore</h2>
            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-cream/70 transition hover:text-rose">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg text-cream">Find us</h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-rose" aria-hidden="true" />
                <span>{bakery.location}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-rose" aria-hidden="true" />
                <a href={`tel:${bakery.phoneDisplay.replace(/\s/g, '')}`} className="transition hover:text-rose">
                  {bakery.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-rose" aria-hidden="true" />
                <a href={`mailto:${bakery.email}`} className="break-all transition hover:text-rose">
                  {bakery.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={18} className="mt-0.5 shrink-0 text-rose" aria-hidden="true" />
                <a
                  href={bakery.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-rose"
                >
                  {bakery.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {bakery.name}. Baked with love, every single time.</p>
          <p>Home bakery · Small batches · Big heart</p>
        </div>
      </div>
    </footer>
  )
}
