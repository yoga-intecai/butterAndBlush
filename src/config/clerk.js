export const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim() || ''

export const isClerkConfigured = Boolean(
  clerkPublishableKey &&
    (clerkPublishableKey.startsWith('pk_test_') || clerkPublishableKey.startsWith('pk_live_'))
)

export const clerkRoutes = {
  signIn: import.meta.env.VITE_CLERK_SIGN_IN_URL || '/sign-in',
  signUp: import.meta.env.VITE_CLERK_SIGN_UP_URL || '/sign-up',
  dashboard: '/dashboard',
  account: '/account',
  afterSignOut: '/',
}

export function sanitizeRedirectPath(rawPath, fallback = clerkRoutes.dashboard) {
  if (!rawPath || typeof rawPath !== 'string') return fallback

  // Support both relative paths and same-origin absolute URLs
  if (rawPath.startsWith('/') && !rawPath.startsWith('//')) {
    if (rawPath.startsWith(clerkRoutes.signIn) || rawPath.startsWith(clerkRoutes.signUp)) {
      return fallback
    }
    return rawPath
  }

  if (typeof window !== 'undefined') {
    try {
      const parsed = new URL(rawPath, window.location.origin)
      if (parsed.origin === window.location.origin) {
        const relative = `${parsed.pathname}${parsed.search}${parsed.hash}`
        if (relative.startsWith(clerkRoutes.signIn) || relative.startsWith(clerkRoutes.signUp)) {
          return fallback
        }
        return relative
      }
    } catch {
      return fallback
    }
  }

  return fallback
}

export const butterAndBlushClerkAppearance = {
  variables: {
    colorPrimary: '#4A2E29',
    colorTextOnPrimaryBackground: '#FFF9F3',
    colorBackground: '#FFFDFA',
    colorInputBackground: '#FFF9F3',
    colorInputText: '#4A2E29',
    colorText: '#4A2E29',
    colorTextSecondary: '#987A6F',
    colorNeutral: '#4A2E29',
    colorDanger: '#B91C1C',
    fontFamily: "'Manrope', ui-sans-serif, system-ui, sans-serif",
    fontFamilyButtons: "'Manrope', ui-sans-serif, system-ui, sans-serif",
    borderRadius: '1rem',
  },
  elements: {
    rootBox: 'w-full',
    cardBox: 'w-full shadow-card rounded-4xl border border-cocoa/10',
    card: 'bg-ivory/95 rounded-4xl shadow-none border-0',
    headerTitle: 'font-display text-cocoa text-2xl',
    headerSubtitle: 'text-taupe text-sm',
    socialButtonsBlockButton:
      'rounded-2xl border border-cocoa/15 bg-cream/70 text-cocoa hover:bg-blush/50 transition',
    socialButtonsBlockButtonText: 'font-semibold text-cocoa',
    dividerLine: 'bg-cocoa/10',
    dividerText: 'text-taupe text-xs',
    formFieldLabel: 'text-cocoa font-semibold text-xs',
    formFieldInput:
      'rounded-2xl border border-cocoa/15 bg-cream/70 text-cocoa focus:border-chocolate focus:bg-white focus:ring-2 focus:ring-blush',
    formButtonPrimary:
      'rounded-full bg-cocoa text-cream hover:bg-chocolate shadow-card transition-all min-h-11 font-semibold',
    footerActionLink: 'text-chocolate hover:text-cocoa font-semibold',
    identityPreviewEditButton: 'text-chocolate hover:text-cocoa',
    formResendCodeLink: 'text-chocolate hover:text-cocoa font-semibold',
    userButtonAvatarBox: 'h-10 w-10 ring-2 ring-blush hover:ring-rose transition',
    userButtonPopoverCard: 'rounded-3xl border border-cocoa/10 bg-ivory shadow-float',
    userButtonPopoverActionButton: 'text-cocoa hover:bg-blush/50 rounded-xl',
    userButtonPopoverFooter: 'border-t border-cocoa/10',
    profileSectionPrimaryButton: 'text-chocolate hover:text-cocoa',
    navbarButton: 'text-cocoa/80 hover:text-cocoa hover:bg-blush/40 rounded-xl',
  },
}
