import { ClerkFailed, ClerkLoaded, ClerkLoading, SignIn, useAuth } from '@clerk/react'
import { Loader2 } from 'lucide-react'
import { Navigate, useSearchParams } from 'react-router-dom'
import AuthPageShell from '../components/auth/AuthPageShell'
import ClerkSetupNotice from '../components/auth/ClerkSetupNotice'
import { clerkRoutes, isClerkConfigured, sanitizeRedirectPath } from '../config/clerk'

function ClerkSignInContent({ redirectTarget }) {
  const { isLoaded, isSignedIn } = useAuth()

  if (isLoaded && isSignedIn) {
    return <Navigate to={redirectTarget} replace />
  }

  const signUpHref =
    redirectTarget !== clerkRoutes.dashboard
      ? `${clerkRoutes.signUp}?redirect_url=${encodeURIComponent(redirectTarget)}`
      : clerkRoutes.signUp

  return (
    <div className="w-full max-w-[440px]">
      <ClerkLoading>
        <div className="surface flex flex-col items-center p-10 text-center">
          <Loader2 size={24} className="animate-spin text-chocolate" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-taupe">Loading sign-in…</p>
        </div>
      </ClerkLoading>
      <ClerkFailed>
        <div className="surface p-8 text-center">
          <p className="font-display text-xl text-cocoa">Unable to load Clerk sign-in</p>
          <p className="mt-2 text-sm text-taupe">
            Please verify your internet connection and <code className="font-semibold">VITE_CLERK_PUBLISHABLE_KEY</code>.
          </p>
        </div>
      </ClerkFailed>
      <ClerkLoaded>
        <SignIn
          path={clerkRoutes.signIn}
          routing="path"
          signUpUrl={signUpHref}
          fallbackRedirectUrl={redirectTarget}
        />
      </ClerkLoaded>
    </div>
  )
}

export default function SignInPage() {
  const [searchParams] = useSearchParams()
  const redirectTarget = sanitizeRedirectPath(searchParams.get('redirect_url'), clerkRoutes.dashboard)

  return (
    <AuthPageShell
      eyebrow="Welcome back"
      title="Sign in to your bakery account"
      description="Sign in with your verified account to open your Butter & Blush customer dashboard and manage your profile settings."
      breadcrumbLabel="Sign In"
    >
      {isClerkConfigured ? <ClerkSignInContent redirectTarget={redirectTarget} /> : <ClerkSetupNotice mode="sign-in" />}
    </AuthPageShell>
  )
}
