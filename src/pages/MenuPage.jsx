import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CategoryFilter from '../components/CategoryFilter'
import PageHero from '../components/PageHero'
import ProductGrid from '../components/ProductGrid'
import { categories, products } from '../data/products'
import useFilteredProducts from '../hooks/useFilteredProducts'

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const requestedCategory = searchParams.get('category')
  const activeCategory = categories.some((category) => category.name === requestedCategory) ? requestedCategory : 'All'
  const visibleItems = useFilteredProducts(products, activeCategory, query)

  useEffect(() => {
    if (!isLoading) return undefined
    const timer = window.setTimeout(() => setIsLoading(false), 220)
    return () => window.clearTimeout(timer)
  }, [isLoading])

  const handleCategoryChange = (category) => {
    if (category !== activeCategory) setIsLoading(true)
    const nextParams = new URLSearchParams(searchParams)
    if (category === 'All') {
      nextParams.delete('category')
    } else {
      nextParams.set('category', category)
    }
    setSearchParams(nextParams, { replace: true })
  }

  const resetFilters = () => {
    setQuery('')
    handleCategoryChange('All')
  }

  return (
    <>
      <PageHero
        eyebrow="The menu"
        title="Made fresh, made for you"
        description="Browse our small-batch bakes. Pick a category, search for a favourite and order straight on WhatsApp."
      />

      <section className="py-16 sm:py-20">
        <div className="container-wide">
          <CategoryFilter categories={categories.map((category) => category.name)} activeCategory={activeCategory} onChange={handleCategoryChange} />

          <div className="relative mx-auto mt-8 w-full max-w-md">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-taupe" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setIsLoading(true)
              }}
              placeholder="Search cakes, brownies, cookies…"
              aria-label="Search the menu"
              className="field min-h-12 pl-11"
            />
          </div>

          <p className="mt-8 text-center text-sm font-semibold text-taupe" aria-live="polite">
            {isLoading ? 'Finding your treats…' : `${visibleItems.length} sweet ${visibleItems.length === 1 ? 'treat' : 'treats'} to explore`}
          </p>

          <div className="mt-6">
            <ProductGrid products={visibleItems} isLoading={isLoading} onReset={resetFilters} />
          </div>
        </div>
      </section>
    </>
  )
}
