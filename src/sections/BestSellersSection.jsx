import { ArrowRight } from 'lucide-react'
import ActionButton from '../components/ActionButton'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { featuredProducts } from '../data/products'

export default function BestSellersSection() {
  return (
    <section id="best-sellers" className="bg-white/55 py-20 sm:py-28">
      <div className="container-wide">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Most loved"
            title={<>Our Best Sellers</>}
            description="The little treats our customers come back for again and again."
          />
          <ActionButton to="/menu" variant="outline" icon={ArrowRight} className="shrink-0 self-start sm:self-auto">
            View full menu
          </ActionButton>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredProducts.slice(0, 8).map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 70} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
