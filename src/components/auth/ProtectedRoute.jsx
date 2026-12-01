import { useAuth } from '@clerk/react'
import { Loader2 } from 'lucide-react'
import { Navigate, useLocation } from 'react-router-dom'
import { clerkRoutes, isClerkConfigured } from '../../config/clerk'

function ClerkProtectedGate({ children }) {
  const { isLoaded, isSignedIn } = useAuth()
  const location = useLocation()

  if (!isLoaded) {
    return (
      <section className="flex min-h-[65vh] items-center justify-center px-5 py-24">
        <div className="surface flex max-w-md flex-col items-center p-8 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-cocoa">
            <Loader2 size={22} className="animate-spin" aria-hidden="true" />
          </span>
          <p className="mt-4 font-display text-xl text-cocoa">Checking your bakery account…</p>
          <p className="mt-2 text-sm text-taupe">Verifying your Clerk session before opening this page.</p>
        </div>
      </section>
    )
  }

  if (!isSignedIn) {
    const intendedPath = `${location.pathname}${location.search}${location.hash}`
    const signInTarget = `${clerkRoutes.signIn}?redirect_url=${encodeURIComponent(intendedPath)}`
    return <Navigate to={signInTarget} replace />
  }

  return children
}

export default function ProtectedRoute({ children }) {
  const location = useLocation()

  if (!isClerkConfigured) {
    const intendedPath = `${location.pathname}${location.search}${location.hash}`
    const signInTarget = `${clerkRoutes.signIn}?redirect_url=${encodeURIComponent(intendedPath)}`
    return <Navigate to={signInTarget} replace />
  }

  return <ClerkProtectedGate>{children}</ClerkProtectedGate>
}
