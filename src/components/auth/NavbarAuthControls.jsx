import { Show, SignOutButton, UserButton } from '@clerk/react'
import { LayoutDashboard, LogOut, Settings } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { clerkRoutes, isClerkConfigured } from '../../config/clerk'

function GuestLinks({ onNavigate, compact = false }) {
  if (compact) {
    return (
      <div className="mt-2 grid grid-cols-2 gap-2 border-t border-cocoa/10 pt-3">
        <Link
          to={clerkRoutes.signIn}
          onClick={onNavigate}
          className="btn-outline min-h-11 px-4 py-2 text-sm"
        >
          Sign In
        </Link>
        <Link
          to={clerkRoutes.signUp}
          onClick={onNavigate}
          className="btn-light min-h-11 px-4 py-2 text-sm"
        >
          Sign Up
        </Link>
      </div>
    )
  }

  return (
    <>
      <NavLink
        to={clerkRoutes.signIn}
        className={({ isActive }) =>
          `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
            isActive ? 'bg-blush text-cocoa' : 'text-cocoa/75 hover:bg-blush/60 hover:text-cocoa'
          }`
        }
      >
        Sign In
      </NavLink>
      <Link
        to={clerkRoutes.signUp}
        className="btn-outline min-h-10 whitespace-nowrap px-4 py-2 text-sm"
      >
        Sign Up
      </Link>
    </>
  )
}

export function DesktopAuthControls() {
  if (!isClerkConfigured) {
    return <GuestLinks />
  }

  return (
    <>
      <Show when="signed-out">
        <GuestLinks />
      </Show>

      <Show when="signed-in">
        <NavLink
          to={clerkRoutes.dashboard}
          className={({ isActive }) =>
            `inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
              isActive ? 'bg-blush text-cocoa' : 'text-cocoa/75 hover:bg-blush/60 hover:text-cocoa'
            }`
          }
        >
          <LayoutDashboard size={15} aria-hidden="true" />
          <span>Dashboard</span>
        </NavLink>
        <UserButton userProfileMode="navigation" userProfileUrl={clerkRoutes.account}>
          <UserButton.MenuItems>
            <UserButton.Link
              label="Customer Dashboard"
              labelIcon={<LayoutDashboard size={15} aria-hidden="true" />}
              href={clerkRoutes.dashboard}
            />
          </UserButton.MenuItems>
        </UserButton>
      </Show>
    </>
  )
}

export function MobileHeaderUserButton() {
  if (!isClerkConfigured) {
    return null
  }

  return (
    <Show when="signed-in">
      <UserButton userProfileMode="navigation" userProfileUrl={clerkRoutes.account}>
        <UserButton.MenuItems>
          <UserButton.Link
            label="Customer Dashboard"
            labelIcon={<LayoutDashboard size={15} aria-hidden="true" />}
            href={clerkRoutes.dashboard}
          />
        </UserButton.MenuItems>
      </UserButton>
    </Show>
  )
}

export function MobileDrawerAuthLinks({ onNavigate }) {
  if (!isClerkConfigured) {
    return <GuestLinks compact onNavigate={onNavigate} />
  }

  return (
    <>
      <Show when="signed-out">
        <GuestLinks compact onNavigate={onNavigate} />
      </Show>

      <Show when="signed-in">
        <div className="mt-2 space-y-1 border-t border-cocoa/10 pt-2">
          <NavLink
            to={clerkRoutes.dashboard}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex min-h-12 items-center gap-2.5 rounded-2xl px-4 text-sm font-semibold transition-colors ${
                isActive ? 'bg-blush text-cocoa' : 'text-cocoa/75 hover:bg-cream hover:text-cocoa'
              }`
            }
          >
            <LayoutDashboard size={16} aria-hidden="true" />
            <span>Dashboard</span>
          </NavLink>
          <NavLink
            to={clerkRoutes.account}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex min-h-12 items-center gap-2.5 rounded-2xl px-4 text-sm font-semibold transition-colors ${
                isActive ? 'bg-blush text-cocoa' : 'text-cocoa/75 hover:bg-cream hover:text-cocoa'
              }`
            }
          >
            <Settings size={16} aria-hidden="true" />
            <span>Account Settings</span>
          </NavLink>
          <SignOutButton redirectUrl={clerkRoutes.afterSignOut}>
            <button
              type="button"
              onClick={onNavigate}
              className="flex min-h-12 w-full items-center gap-2.5 rounded-2xl px-4 text-left text-sm font-semibold text-chocolate transition-colors hover:bg-cream hover:text-cocoa"
            >
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </SignOutButton>
        </div>
      </Show>
    </>
  )
}
