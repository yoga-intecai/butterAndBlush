import { ClerkFailed, ClerkLoaded, ClerkLoading, SignUp, useAuth } from '@clerk/react'
import { Loader2 } from 'lucide-react'
import { Navigate, useSearchParams } from 'react-router-dom'
import AuthPageShell from '../components/auth/AuthPageShell'
import ClerkSetupNotice from '../components/auth/ClerkSetupNotice'
import { clerkRoutes, isClerkConfigured, sanitizeRedirectPath } from '../config/clerk'

function ClerkSignUpContent({ redirectTarget }) {
  const { isLoaded, isSignedIn } = useAuth()

  if (isLoaded && isSignedIn) {
    return <Navigate to={redirectTarget} replace />
  }

  const signInHref =
    redirectTarget !== clerkRoutes.dashboard
      ? `${clerkRoutes.signIn}?redirect_url=${encodeURIComponent(redirectTarget)}`
      : clerkRoutes.signIn

  return (
    <div className="w-full max-w-[440px]">
      <ClerkLoading>
        <div className="surface flex flex-col items-center p-10 text-center">
          <Loader2 size={24} className="animate-spin text-chocolate" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-taupe">Loading sign-up…</p>
        </div>
      </ClerkLoading>
      <ClerkFailed>
        <div className="surface p-8 text-center">
          <p className="font-display text-xl text-cocoa">Unable to load Clerk sign-up</p>
          <p className="mt-2 text-sm text-taupe">
            Please verify your internet connection and <code className="font-semibold">VITE_CLERK_PUBLISHABLE_KEY</code>.
          </p>
        </div>
      </ClerkFailed>
      <ClerkLoaded>
        <SignUp
          path={clerkRoutes.signUp}
          routing="path"
          signInUrl={signInHref}
          fallbackRedirectUrl={redirectTarget}
        />
      </ClerkLoaded>
    </div>
  )
}

export default function SignUpPage() {
  const [searchParams] = useSearchParams()
  const redirectTarget = sanitizeRedirectPath(searchParams.get('redirect_url'), clerkRoutes.dashboard)

  return (
    <AuthPageShell
      eyebrow="Join our bakery"
      title="Create your Butter & Blush account"
      description="Create a customer account with email verification to access your dashboard, keep your profile up to date, and manage your account settings."
      breadcrumbLabel="Sign Up"
    >
      {isClerkConfigured ? <ClerkSignUpContent redirectTarget={redirectTarget} /> : <ClerkSetupNotice mode="sign-up" />}
    </AuthPageShell>
  )
}
