import { BadgeCheck, CakeSlice, Leaf } from 'lucide-react'
import ActionButton from '../components/ActionButton'
import Reveal from '../components/Reveal'
import { photo } from '../config/bakery'

const highlights = [
  { icon: CakeSlice, title: 'Homemade, always', text: 'Baked in our home kitchen, never mass produced.' },
  { icon: Leaf, title: 'Quality ingredients', text: 'Real butter, fresh cream and thoughtful flavours.' },
  { icon: BadgeCheck, title: 'Made for you', text: 'Every order is prepared fresh, just for your celebration.' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-wide grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-lg">
          <div className="aspect-[4/5] overflow-hidden rounded-5xl bg-blush shadow-soft">
            <img
              src={photo('photo-1606890737304-57a1ca8a5b62', 1000, 1250)}
              alt="A hand-finished cake made in the home bakery"
              loading="lazy"
              className="image-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 h-40 w-40 overflow-hidden rounded-4xl border-8 border-cream bg-sand shadow-soft sm:right-6 sm:h-48 sm:w-48">
            <img
              src={photo('photo-1499636136210-6f4ee915583e', 600, 600)}
              alt="Freshly baked chocolate chunk cookies"
              loading="lazy"
              className="image-cover"
            />
          </div>
          <div className="absolute left-5 top-5 rounded-full bg-cream/95 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-chocolate shadow-card">
            Our little kitchen
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow">About our bakery</p>
          <h2 className="mt-5 text-3xl leading-tight text-cocoa sm:text-4xl lg:text-[2.9rem]">
            A home bakery built on the simplest ingredient: <span className="italic text-chocolate">love.</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-taupe sm:text-base">
            Butter &amp; Blush began with a tiny oven, a family recipe book and a habit of baking something lovely for
            every occasion. What started as gifts for friends slowly grew into a home bakery serving neighbourhood
            celebrations.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
            We still bake the same way — slowly, carefully and in small batches. No shortcuts, no mass production. Just
            good ingredients, honest flavours and desserts that feel like a warm hug.
          </p>

          <div className="mt-8 space-y-4">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush text-chocolate">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base text-cocoa">{title}</h3>
                  <p className="mt-1 text-sm text-taupe">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <ActionButton to="/about" variant="outline" className="mt-9">
            Read our story
          </ActionButton>
        </Reveal>
      </div>
    </section>
  )
}
