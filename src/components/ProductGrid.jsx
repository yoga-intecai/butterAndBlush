import { SearchX } from 'lucide-react'
import ProductCard from './ProductCard'

function ProductSkeleton() {
  return (
    <div className="surface overflow-hidden p-0" aria-hidden="true">
      <div className="aspect-[4/3] animate-pulse bg-sand" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 animate-pulse rounded-full bg-sand" />
        <div className="h-5 w-3/4 animate-pulse rounded-full bg-sand" />
        <div className="h-3 w-full animate-pulse rounded-full bg-sand" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-sand" />
        <div className="mt-5 h-10 w-full animate-pulse rounded-full bg-sand" />
      </div>
    </div>
  )
}

export default function ProductGrid({ products, isLoading, onReset }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" role="status" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, index) => (
          <ProductSkeleton key={index} />
        ))}
        <span className="sr-only">Loading delicious treats…</span>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="surface flex flex-col items-center px-6 py-20 text-center" role="status">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blush text-chocolate">
          <SearchX size={28} aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl text-cocoa">No treats found</h3>
        <p className="mt-2 max-w-md text-sm text-taupe">
          We could not find a match for that selection. Try another category or a different search.
        </p>
        {onReset ? (
          <button type="button" onClick={onReset} className="btn-outline mt-6">
            Show all treats
          </button>
        ) : null}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
