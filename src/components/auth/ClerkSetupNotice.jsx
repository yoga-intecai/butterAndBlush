import { KeyRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ClerkSetupNotice({ mode = 'sign-in' }) {
  const actionLabel = mode === 'sign-up' ? 'customer registration' : 'customer sign-in'

  return (
    <div className="surface mx-auto max-w-lg p-8 text-left sm:p-10">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-cocoa">
        <KeyRound size={22} aria-hidden="true" />
      </div>
      <p className="eyebrow mt-6">Clerk setup required</p>
      <h2 className="mt-3 text-2xl text-cocoa sm:text-3xl">Connect your Clerk Publishable Key</h2>
      <p className="mt-3 text-sm leading-relaxed text-taupe">
        Real Clerk authentication is wired up for {actionLabel}, but{' '}
        <code className="rounded bg-blush/70 px-1.5 py-0.5 text-xs font-semibold text-cocoa">
          VITE_CLERK_PUBLISHABLE_KEY
        </code>{' '}
        is not configured yet in your local environment.
      </p>
      <div className="mt-6 rounded-3xl border border-cocoa/10 bg-cream p-5 text-xs leading-relaxed text-cocoa/85">
        <p className="font-semibold text-cocoa">Quick setup steps:</p>
        <ol className="mt-2 list-decimal space-y-1.5 pl-4">
          <li>Copy <code className="font-semibold">.env.example</code> to <code className="font-semibold">.env.local</code>.</li>
          <li>Paste your Publishable Key (<code className="font-semibold">pk_test_...</code>) from the Clerk Dashboard.</li>
          <li>Restart the Vite dev or preview server.</li>
        </ol>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn-outline">
          Back to bakery home
        </Link>
        <Link to="/menu" className="btn-light">
          Explore the menu
        </Link>
      </div>
    </div>
  )
}
