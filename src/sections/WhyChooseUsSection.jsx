import { BadgeCheck, Clock3, Gift, Heart, Leaf, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const reasons = [
  { icon: Sparkles, title: 'Freshly baked', text: 'Baked on the day of pickup, never sitting on a shelf.' },
  { icon: Leaf, title: 'Premium ingredients', text: 'Real butter, fresh fruits and carefully chosen flavours.' },
  { icon: Gift, title: 'Custom-made orders', text: 'Your colours, themes and message, beautifully brought to life.' },
  { icon: BadgeCheck, title: 'Homemade quality', text: 'Small-batch baking with the warmth of a home kitchen.' },
  { icon: Heart, title: 'Made with love', text: 'The little hand-finished details are our favourite part.' },
  { icon: Clock3, title: 'On-time, every time', text: 'Careful packing and punctual pickups for your big day.' },
]

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-gradient-to-b from-blush/45 via-blush/25 to-cream py-20 sm:py-28">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Why choose us"
          title="Baked differently, because it matters"
          description="A home bakery is a promise of care. Here is what that promise looks like in every order."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={(index % 3) * 70}>
              <article className="surface h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-chocolate">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg text-cocoa">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
