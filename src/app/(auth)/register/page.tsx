'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Legacy /register route — redirects to the canonical passenger register at /auth/register.
 * This ensures any old links or bookmarks still work correctly.
 */
export default function RegisterRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/auth/register');
  }, [router]);

  return null;
}
