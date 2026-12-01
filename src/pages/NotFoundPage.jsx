import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import ActionButton from '../components/ActionButton'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-5 py-24 text-center">
      <div>
        <p className="eyebrow">404 · Page not found</p>
        <h1 className="mt-5 font-display text-5xl text-cocoa sm:text-6xl">This crumb went missing</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-taupe">
          The page you are looking for is not here, but there is plenty of sweetness waiting on our menu.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ActionButton to="/" icon={ArrowLeft}>
            Back to home
          </ActionButton>
          <Link to="/menu" className="btn-outline">
            Browse the menu
          </Link>
        </div>
      </div>
    </section>
  )
}
