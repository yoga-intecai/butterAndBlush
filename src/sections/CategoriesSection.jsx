import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { categories } from '../data/products'

export default function CategoriesSection() {
  return (
    <section id="categories" className="py-20 sm:py-28">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our menu"
          title="Something sweet for every moment"
          description="From towering birthday cakes to little boxes of joy — explore what we bake."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Reveal key={category.name} delay={(index % 4) * 60}>
                <Link
                  to={`/menu?category=${encodeURIComponent(category.name)}`}
                  className="group surface block h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="image-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-chocolate shadow-card">
                      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2 p-4 sm:p-5">
                    <div>
                      <h3 className="font-display text-base leading-snug text-cocoa sm:text-lg">{category.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-taupe">{category.description}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="mt-0.5 shrink-0 text-chocolate transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
