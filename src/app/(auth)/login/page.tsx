'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Legacy /login route — redirects to the canonical passenger login at /auth/login.
 * This ensures any old links or bookmarks still work correctly.
 */
export default function LoginRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/auth/login');
  }, [router]);

  return null;
}
