import { Quote, Star } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { reviews } from '../data/reviews'

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-white/60 py-20 sm:py-28">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Kind words"
          title="Sweet notes from our customers"
          description="Nothing makes us happier than being part of your celebrations."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, index) => (
            <Reveal key={review.id} delay={(index % 4) * 70}>
              <article className="surface flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-[#D89B5C]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, star) => (
                      <Star key={star} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </div>
                  <Quote size={20} className="text-rose/70" aria-hidden="true" />
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-cocoa/80">“{review.quote}”</p>
                <div className="mt-6 flex items-center gap-3 border-t border-cocoa/8 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-xs font-bold text-chocolate">
                    {review.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-cocoa">{review.name}</span>
                    <span className="mt-0.5 block text-xs text-taupe">{review.role}</span>
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
