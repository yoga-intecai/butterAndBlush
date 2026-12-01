import { ClerkProvider } from '@clerk/react'
import { useNavigate } from 'react-router-dom'
import {
  butterAndBlushClerkAppearance,
  clerkPublishableKey,
  clerkRoutes,
  isClerkConfigured,
} from '../../config/clerk'

export default function ClerkAuthProvider({ children }) {
  const navigate = useNavigate()

  if (!isClerkConfigured) {
    return children
  }

  return (
    <ClerkProvider
      publishableKey={clerkPublishableKey}
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
      signInUrl={clerkRoutes.signIn}
      signUpUrl={clerkRoutes.signUp}
      signInFallbackRedirectUrl={clerkRoutes.dashboard}
      signUpFallbackRedirectUrl={clerkRoutes.dashboard}
      afterSignOutUrl={clerkRoutes.afterSignOut}
      appearance={butterAndBlushClerkAppearance}
    >
      {children}
    </ClerkProvider>
  )
}
