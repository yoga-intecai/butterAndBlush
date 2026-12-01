import { ArrowRight, Heart, MessageCircle, Sparkles } from 'lucide-react'
import ActionButton from '../components/ActionButton'
import Reveal from '../components/Reveal'
import { buildWhatsAppUrl, photo } from '../config/bakery'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-12 sm:pb-28 sm:pt-16">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-peach/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blush/70 blur-3xl" aria-hidden="true" />

      <div className="container-wide relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Home bakery · Made to order
          </p>
          <h1 className="mt-6 text-[2.7rem] leading-[1.06] tracking-tight text-cocoa sm:text-6xl lg:text-[4.4rem]">
            Freshly Baked <span className="italic text-chocolate">with Love</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-taupe sm:text-base lg:text-lg">
            Honest, homemade cakes and desserts made in small batches with quality ingredients. Every box is baked
            fresh, finished by hand and packed with a little bit of our heart.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ActionButton to="/menu" icon={ArrowRight}>
              Explore Our Menu
            </ActionButton>
            <ActionButton
              href={buildWhatsAppUrl('Hi Butter & Blush! I would like to place an order.')}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              icon={MessageCircle}
            >
              Order Now
            </ActionButton>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-cocoa/10 pt-6">
            <div>
              <dt className="font-display text-2xl text-cocoa sm:text-3xl">100%</dt>
              <dd className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-taupe">Homemade</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-cocoa sm:text-3xl">Fresh</dt>
              <dd className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-taupe">Every day</dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-cocoa sm:text-3xl">Made</dt>
              <dd className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-taupe">To order</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative">
            <div className="overflow-hidden rounded-[2.5rem] rounded-t-[10rem] bg-blush shadow-float">
              <img
                src={photo('photo-1578985545062-69928b1d9587', 1100, 1350)}
                alt="Beautifully decorated freshly baked cake"
                className="aspect-[4/5] w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="absolute -right-2 top-10 hidden h-28 w-28 overflow-hidden rounded-full border-4 border-cream shadow-card sm:block lg:-right-6">
              <img
                src={photo('photo-1464349095431-e9a21285b5f3', 400, 400)}
                alt="Pastel buttercream cupcakes"
                className="image-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute bottom-5 left-3 right-3 flex items-center gap-3 rounded-3xl border border-white/70 bg-cream/95 p-4 shadow-float backdrop-blur sm:bottom-8 sm:-left-8 sm:right-auto sm:w-64">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-chocolate">
                <Heart size={20} fill="currentColor" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-cocoa">Made fresh daily</span>
                <span className="mt-0.5 block text-xs text-taupe">Small batches, big love</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
