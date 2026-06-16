'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth.store';
import Button from '@/components/ui/Button';
import {
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  Ticket,
  ChevronDown,
} from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const { user, isAuthenticated, logout } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'COMPANY_ADMIN':
        return '/company/dashboard';
      case 'PLATFORM_ADMIN':
        return '/admin/dashboard';
      default:
        return '/bookings';
    }
  };

  const getLogoutRedirect = () => {
    if (!user) return '/auth/login';
    switch (user.role) {
      case 'COMPANY_ADMIN':
        return '/auth/company';
      case 'PLATFORM_ADMIN':
        return '/auth/admin';
      default:
        return '/auth/login';
    }
  };

  // If a company/admin user somehow lands on a passenger page, show them a banner link
  const isNonPassenger = user && (user.role === 'COMPANY_ADMIN' || user.role === 'PLATFORM_ADMIN');

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-hop-border/50'
          : 'bg-transparent'
      )}
    >
      {/* Admin/Company portal redirect banner */}
      {isNonPassenger && (
        <div className="bg-hop-dark text-white text-[10px] font-bold text-center py-1.5 px-4 flex items-center justify-center gap-3">
          <span className="text-white/60">
            Signed in as {user.role === 'COMPANY_ADMIN' ? 'Company Admin' : 'Platform Admin'}
          </span>
          <Link
            href={getDashboardLink()}
            className="text-hop-orange underline underline-offset-2 hover:text-hop-orange/80 transition-colors"
          >
            Go to your dashboard →
          </Link>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-hop-orange flex items-center justify-center group-hover:scale-105 transition-transform">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 17h1l1-5h14l1 5h1a1 1 0 011 1v1a1 1 0 01-1 1H2a1 1 0 01-1-1v-1a1 1 0 011-1z"
                    fill="white"
                    opacity="0.9"
                  />
                  <rect x="4" y="7" width="16" height="5" rx="2" fill="white" />
                  <circle cx="7" cy="20" r="1.5" fill="white" />
                  <circle cx="17" cy="20" r="1.5" fill="white" />
                </svg>
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className={cn(
                'transition-colors duration-300',
                isHomePage && !scrolled ? 'text-white' : 'text-hop-ink'
              )}>
                hop
              </span>
              <span className="text-hop-orange">On</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/search"
              className={cn(
                'text-sm font-medium transition-colors duration-300 hover:text-hop-orange',
                isHomePage && !scrolled ? 'text-white/70 hover:text-white' : 'text-hop-muted'
              )}
            >
              Find Trips
            </Link>
            <Link
              href="/track"
              className={cn(
                'text-sm font-medium transition-colors duration-300 hover:text-hop-orange',
                isHomePage && !scrolled ? 'text-white/70 hover:text-white' : 'text-hop-muted'
              )}
            >
              Track Bus
            </Link>
            <Link
              href="/about"
              className={cn(
                'text-sm font-medium transition-colors duration-300 hover:text-hop-orange',
                isHomePage && !scrolled ? 'text-white/70 hover:text-white' : 'text-hop-muted'
              )}
            >
              For Companies
            </Link>
          </div>

          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-hop-orange-light transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-hop-orange/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-hop-orange">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className={cn(
                    'text-sm font-medium max-w-[120px] truncate transition-colors duration-300',
                    isHomePage && !scrolled ? 'text-white' : 'text-hop-ink'
                  )}>
                    {user.name}
                  </span>
                  <ChevronDown className={cn(
                    'w-4 h-4 transition-colors duration-300',
                    isHomePage && !scrolled ? 'text-white/70' : 'text-hop-muted'
                  )} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-hop-border/50 py-2 animate-fade-in-up">
                    <Link
                      href="/profile"
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-hop-ink hover:bg-hop-orange-light transition-colors"
                      onClick={() => setProfileOpen(false)}
                    >
                      <User className="w-4 h-4 text-hop-muted" />
                      Profile
                    </Link>
                    
                    {user.role === 'PASSENGER' ? (
                      <Link
                        href="/bookings"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-hop-ink hover:bg-hop-orange-light transition-colors"
                        onClick={() => setProfileOpen(false)}
                      >
                        <Ticket className="w-4 h-4 text-hop-muted" />
                        My Bookings
                      </Link>
                    ) : (
                      <Link
                        href={getDashboardLink()}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-hop-ink hover:bg-hop-orange-light transition-colors"
                        onClick={() => setProfileOpen(false)}
                      >
                        <LayoutDashboard className="w-4 h-4 text-hop-muted" />
                        Dashboard
                      </Link>
                    )}
                    
                    <div className="border-t border-hop-border my-1" />
                    <button
                      onClick={() => {
                        const redirect = getLogoutRedirect();
                        logout();
                        setProfileOpen(false);
                        router.push(redirect);
                      }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button variant="primary" size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors cursor-pointer',
              isHomePage && !scrolled ? 'hover:bg-white/10' : 'hover:bg-hop-orange-light'
            )}
          >
            {mobileOpen ? (
              <X className={cn('w-6 h-6', isHomePage && !scrolled ? 'text-white' : 'text-hop-ink')} />
            ) : (
              <Menu className={cn('w-6 h-6', isHomePage && !scrolled ? 'text-white' : 'text-hop-ink')} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-b border-hop-border shadow-2xl animate-fade-in-up origin-top">
          <div className="px-4 py-6 space-y-2">
            <Link
              href="/search"
              className="block px-4 py-3 text-sm font-medium text-hop-ink rounded-xl hover:bg-hop-orange-light transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Find Trips
            </Link>
            <Link
              href="/track"
              className="block px-4 py-3 text-sm font-medium text-hop-ink rounded-xl hover:bg-hop-orange-light transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Track Bus
            </Link>
            <Link
              href="/about"
              className="block px-4 py-3 text-sm font-medium text-hop-ink rounded-xl hover:bg-hop-orange-light transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              For Companies
            </Link>
            <div className="border-t border-hop-border my-3" />
            {isAuthenticated && user ? (
              <>
                <Link
                  href="/profile"
                  className="block px-4 py-3 text-sm font-medium text-hop-ink rounded-xl hover:bg-hop-orange-light transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Profile
                </Link>
                {user.role === 'PASSENGER' ? (
                  <Link
                    href="/bookings"
                    className="block px-4 py-3 text-sm font-medium text-hop-ink rounded-xl hover:bg-hop-orange-light transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    My Bookings
                  </Link>
                ) : (
                  <Link
                    href={getDashboardLink()}
                    className="block px-4 py-3 text-sm font-medium text-hop-ink rounded-xl hover:bg-hop-orange-light transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    const redirect = getLogoutRedirect();
                    logout();
                    setMobileOpen(false);
                    router.push(redirect);
                  }}
                  className="block w-full text-left px-4 py-3 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-colors cursor-pointer"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3 px-4 pt-4 pb-2">
                <Link href="/auth/login" className="w-full" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" size="lg" className="w-full bg-transparent">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register" className="w-full" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="lg" className="w-full shadow-lg">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
