import { useEffect, useState } from 'react'
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { buildWhatsAppUrl } from '../config/bakery'
import ActionButton from './ActionButton'
import {
  DesktopAuthControls,
  MobileDrawerAuthLinks,
  MobileHeaderUserButton,
} from './auth/NavbarAuthControls'
import BrandLogo from './BrandLogo'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Our Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled ? 'border-cocoa/10 bg-cream/90 shadow-card backdrop-blur-xl' : 'border-transparent bg-cream/70 backdrop-blur-md'
      }`}
    >
      <div className="container-wide flex h-[4.5rem] items-center justify-between gap-4">
        <BrandLogo onClick={() => setIsOpen(false)} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors xl:px-4 ${
                  isActive ? 'bg-blush text-cocoa' : 'text-cocoa/70 hover:bg-blush/60 hover:text-cocoa'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <DesktopAuthControls />
          <ActionButton
            href={buildWhatsAppUrl('Hi Butter & Blush! I would like to place an order.')}
            target="_blank"
            rel="noopener noreferrer"
            icon={ArrowRight}
            className="whitespace-nowrap px-5"
          >
            Order Now
          </ActionButton>
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <MobileHeaderUserButton />
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cocoa/15 bg-white/70 text-cocoa transition hover:bg-blush"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <nav
          id="mobile-navigation"
          className="container-wide pb-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="surface rounded-4xl p-3 shadow-float">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-12 items-center rounded-2xl px-4 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-blush text-cocoa' : 'text-cocoa/75 hover:bg-cream hover:text-cocoa'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <MobileDrawerAuthLinks onNavigate={() => setIsOpen(false)} />
            <ActionButton
              href={buildWhatsAppUrl('Hi Butter & Blush! I would like to place an order.')}
              target="_blank"
              rel="noopener noreferrer"
              icon={MessageCircle}
              className="mt-3 w-full"
            >
              Order on WhatsApp
            </ActionButton>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
