import { Camera, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { bakery, buildWhatsAppUrl } from '../config/bakery'

const contactDetails = [
  {
    icon: MessageCircle,
    label: 'WhatsApp us',
    value: bakery.phoneDisplay,
    href: buildWhatsAppUrl('Hi Butter & Blush! I would like to know more about your bakes.'),
    external: true,
  },
  {
    icon: Phone,
    label: 'Give us a call',
    value: bakery.phoneDisplay,
    href: `tel:${bakery.phoneDisplay.replace(/\s/g, '')}`,
  },
  {
    icon: Camera,
    label: 'Follow along',
    value: bakery.instagramHandle,
    href: bakery.instagramUrl,
    external: true,
  },
  {
    icon: MapPin,
    label: 'Service area',
    value: bakery.location,
  },
]

export default function ContactSection() {
  return (
    <section id="contact" className="bg-gradient-to-b from-cream via-blush/25 to-cream py-20 sm:py-28">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Let's bake something"
            title="Order, enquiry or just a hello"
            description="Tell us what you are dreaming up. We would love to make it real for you."
          />

          <div className="mt-9 space-y-4">
            {contactDetails.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush text-chocolate">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[0.12em] text-taupe">{label}</span>
                    <span className="mt-1 block break-words text-sm font-semibold text-cocoa">{value}</span>
                  </span>
                </>
              )

              return href ? (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="surface flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="surface flex items-center gap-4 p-4">
                  {content}
                </div>
              )
            })}
          </div>

          <a
            href={buildWhatsAppUrl('Hi Butter & Blush! I would like to place an order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 w-full sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat with us on WhatsApp
          </a>

          <p className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-taupe">
            <Clock3 size={17} className="mt-0.5 shrink-0 text-chocolate" aria-hidden="true" />
            <span>
              {bakery.hours} {bakery.leadTime}
            </span>
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
