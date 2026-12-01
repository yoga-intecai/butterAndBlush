import { SignOutButton, UserButton, UserProfile, useUser } from '@clerk/react'
import { ArrowLeft, LogOut } from 'lucide-react'
import ActionButton from '../components/ActionButton'
import PageHero from '../components/PageHero'
import { clerkRoutes } from '../config/clerk'

export default function AccountPage() {
  const { user } = useUser()
  const customerName =
    user?.fullName?.trim() ||
    [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim() ||
    user?.username ||
    'Customer Account'
  const primaryEmail = user?.primaryEmailAddress?.emailAddress || ''

  return (
    <>
      <PageHero
        eyebrow="Customer account"
        title="Profile & account settings"
        description="Manage your Butter & Blush customer profile, verified email addresses, password, and active sessions."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ActionButton to={clerkRoutes.dashboard} variant="light" icon={ArrowLeft}>
            Back to Dashboard
          </ActionButton>
          <SignOutButton redirectUrl={clerkRoutes.afterSignOut}>
            <button type="button" className="btn-outline">
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </SignOutButton>
        </div>
      </PageHero>

      <section className="py-14 sm:py-20">
        <div className="container-wide space-y-8">
          <div className="surface flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-center gap-4">
              <UserButton userProfileMode="navigation" userProfileUrl={clerkRoutes.account} />
              <div className="min-w-0">
                <p className="font-display text-xl text-cocoa">{customerName}</p>
                {primaryEmail ? <p className="break-all text-sm text-taupe">{primaryEmail}</p> : null}
              </div>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-chocolate">
              Secured by Clerk
            </p>
          </div>

          <div className="flex justify-center overflow-x-auto">
            <UserProfile
              path={clerkRoutes.account}
              routing="path"
              appearance={{
                elements: {
                  rootBox: 'w-full max-w-4xl',
                  cardBox: 'w-full shadow-card rounded-4xl border border-cocoa/10',
                },
              }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
