import { ArrowRight, ShoppingBag } from 'lucide-react'
import { buildWhatsAppUrl, formatPrice, productOrderMessage } from '../config/bakery'

export default function ProductCard({ product }) {
  return (
    <article className="group surface flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="image-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-chocolate shadow-card">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-chocolate">{product.category}</p>
        <h3 className="mt-2 font-display text-lg leading-snug text-cocoa">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-taupe">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-display text-xl text-cocoa">{formatPrice(product.price)}</span>
          <a
            href={buildWhatsAppUrl(productOrderMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-blush px-4 py-2 text-xs font-bold text-cocoa transition hover:bg-rose hover:text-white"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <ShoppingBag size={15} aria-hidden="true" />
            Order
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}
