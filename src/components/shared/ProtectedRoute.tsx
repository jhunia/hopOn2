'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

/**
 * Wraps any passenger page that requires authentication.
 * Watches auth state reactively — if the user logs out while on the page,
 * they are immediately redirected without needing a page refresh.
 *
 * Before redirecting to login, saves the current URL to sessionStorage
 * so the login page can return the user to where they were.
 */
export default function ProtectedRoute({
  children,
  redirectTo = '/auth/login',
}: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !user) {
      // Save current full path so login can redirect back
      if (typeof window !== 'undefined') {
        const returnUrl = window.location.pathname + window.location.search;
        sessionStorage.setItem('redirectAfterLogin', returnUrl);
      }
      router.replace(redirectTo);
    }
  }, [user, isLoading, router, redirectTo, pathname]);

  // Show a spinner while the auth store is hydrating
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-hop-bg">
        <div className="w-8 h-8 rounded-full border-4 border-hop-orange border-t-transparent animate-spin" />
      </div>
    );
  }

  // Don't render anything while redirecting
  if (!user) {
    return null;
  }

  return <>{children}</>;
}
