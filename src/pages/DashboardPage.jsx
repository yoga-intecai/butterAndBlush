import { SignOutButton, UserButton, useUser } from '@clerk/react'
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CakeSlice,
  LogOut,
  Mail,
  MessageCircle,
  Settings,
  ShoppingBag,
  User as UserIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ActionButton from '../components/ActionButton'
import PageHero from '../components/PageHero'
import { buildWhatsAppUrl } from '../config/bakery'
import { clerkRoutes } from '../config/clerk'

function formatMemberSince(createdAt) {
  if (!createdAt) return 'Recently joined'
  return new Date(createdAt).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function DashboardPage() {
  const { user } = useUser()

  const customerName =
    user?.fullName?.trim() ||
    [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim() ||
    user?.username ||
    'Sweet Guest'
  const firstName = user?.firstName || customerName
  const primaryEmail = user?.primaryEmailAddress?.emailAddress || 'No email on file'
  const isEmailVerified = user?.primaryEmailAddress?.verification?.status === 'verified'

  return (
    <>
      <PageHero
        eyebrow="Customer dashboard"
        title={`Welcome back, ${firstName}`}
        description="View your Butter & Blush customer profile, manage your account settings, and check your bakery order status."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ActionButton to={clerkRoutes.account} icon={Settings}>
            Manage Account
          </ActionButton>
          <ActionButton to="/menu" variant="light" icon={ArrowRight}>
            Explore Our Menu
          </ActionButton>
          <SignOutButton redirectUrl={clerkRoutes.afterSignOut}>
            <button type="button" className="btn-outline">
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </SignOutButton>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="container-wide grid gap-8 lg:grid-cols-[1.05fr_1.35fr]">
          {/* Customer Profile Summary */}
          <div className="surface flex flex-col justify-between p-7 sm:p-9">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Profile information</p>
                  <h2 className="mt-3 text-2xl text-cocoa sm:text-3xl">{customerName}</h2>
                </div>
                <UserButton userProfileMode="navigation" userProfileUrl={clerkRoutes.account} />
              </div>

              <dl className="mt-7 space-y-4 text-sm">
                <div className="flex items-start gap-3 rounded-2xl border border-cocoa/10 bg-cream/75 p-4">
                  <UserIcon size={18} className="mt-0.5 shrink-0 text-chocolate" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-taupe">Customer Name</dt>
                    <dd className="mt-1 font-semibold text-cocoa">{customerName}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-cocoa/10 bg-cream/75 p-4">
                  <Mail size={18} className="mt-0.5 shrink-0 text-chocolate" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-taupe">Email Address</dt>
                    <dd className="mt-1 break-all font-semibold text-cocoa">{primaryEmail}</dd>
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isEmailVerified ? 'bg-blush text-cocoa' : 'bg-sand text-chocolate'
                      }`}
                    >
                      <BadgeCheck size={13} aria-hidden="true" />
                      {isEmailVerified ? 'Verified email' : 'Verification pending'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-cocoa/10 bg-cream/75 p-4">
                  <CalendarDays size={18} className="mt-0.5 shrink-0 text-chocolate" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-taupe">Member Since</dt>
                    <dd className="mt-1 font-semibold text-cocoa">{formatMemberSince(user?.createdAt)}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-cocoa/10 pt-6">
              <Link
                to={clerkRoutes.account}
                className="inline-flex items-center gap-2 text-sm font-semibold text-chocolate transition hover:text-cocoa"
              >
                <Settings size={16} aria-hidden="true" />
                <span>Open full profile &amp; security settings</span>
              </Link>
            </div>
          </div>

          {/* My Orders & Account Actions */}
          <div className="space-y-8">
            <div className="surface p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blush text-cocoa">
                  <ShoppingBag size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="eyebrow">My orders</p>
                  <h2 className="mt-1 text-2xl text-cocoa sm:text-3xl">Order History</h2>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-dashed border-cocoa/20 bg-cream/80 p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blush/80 text-chocolate">
                    <CakeSlice size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg text-cocoa">Order history is not connected yet</h3>
                    <p className="mt-2 text-sm leading-relaxed text-taupe">
                      Butter &amp; Blush currently takes all orders directly via WhatsApp and custom bakery enquiries,
                      and no order database is connected to this website yet. Once an order backend is integrated, your
                      placed orders and delivery updates will appear here.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <ActionButton
                    href={buildWhatsAppUrl(
                      `Hi Butter & Blush! This is ${customerName} (${primaryEmail}). I would like to place a bakery order.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={MessageCircle}
                  >
                    Order on WhatsApp
                  </ActionButton>
                  <ActionButton to="/contact" variant="outline" icon={ArrowRight}>
                    Custom Cake Enquiry
                  </ActionButton>
                </div>
              </div>
            </div>

            <div className="surface flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="eyebrow">Account management</p>
                <h3 className="mt-2 text-xl text-cocoa">Keep your bakery details updated</h3>
                <p className="mt-1.5 text-sm text-taupe">
                  Update your name, email verification, password, or active sessions anytime.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link to={clerkRoutes.account} className="btn-primary">
                  Account Settings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
