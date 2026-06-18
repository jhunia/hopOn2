'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useAuthStore } from '@/store/auth.store';
import { Lock, Phone, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';

export default function PassengerLoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1200)),
      {
        loading: 'Signing you in...',
        success: 'Welcome back!',
        error: 'Failed to sign in.',
      }
    ).then(() => {
      login(
        {
          id: 'user-1',
          name: 'Akwasi Mensah',
          email: 'akwasi@example.com',
          phone: phone,
          role: 'PASSENGER',
          isVerified: true,
          isSuspended: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        'mock-jwt-token',
        'mock-refresh-token'
      );

      // ── Redirect back to where the user came from (booking flow) ──
      let redirectTo = '/';
      if (typeof window !== 'undefined') {
        const saved = sessionStorage.getItem('redirectAfterLogin');
        if (saved) {
          redirectTo = saved;
          sessionStorage.removeItem('redirectAfterLogin');
        }
      }

      router.push(redirectTo);
      setLoading(false);
    });
  };

  return (
    <div className="min-h-screen bg-[#FBFBFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-block flex justify-center">
          <Image
            src="/hopOn_v4.png"
            alt="hopOn logo"
            width={120}
            height={48}
            className="object-contain"
          />
        </Link>
        <h2 className="mt-6 text-2xl font-extrabold text-hop-ink tracking-tight">Sign in to your account</h2>
        <p className="mt-1.5 text-xs text-hop-muted">Access live trip tracking, booking histories, and invoices</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <Card padding="md" className="space-y-6 shadow-md border border-neutral-200/80">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Phone Number"
              placeholder="e.g. 0244123456"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              icon={<Phone className="w-4 h-4 text-hop-muted" />}
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              icon={<Lock className="w-4 h-4 text-hop-muted" />}
            />

            <div className="flex items-center justify-between text-xs font-semibold">
              <label className="flex items-center gap-1.5 text-hop-muted cursor-pointer">
                <input type="checkbox" className="rounded border-neutral-300 text-hop-orange focus:ring-hop-orange" />
                Remember me
              </label>
              <a href="#" className="text-hop-orange hover:underline">Forgot password?</a>
            </div>

            <Button type="submit" loading={loading} className="w-full text-xs font-bold" icon={<ArrowRight className="w-4 h-4" />}>
              Sign In
            </Button>
          </form>

          <div className="text-center text-xs text-hop-muted pt-2 border-t border-neutral-100">
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" className="text-hop-orange font-bold hover:underline">
              Create an account
            </Link>
          </div>
        </Card>

        {/* Discreet company link — visible but not prominent */}
        <p className="mt-6 text-center text-[10px] text-neutral-400">
          Are you a transport company?{' '}
          <Link href="/auth/company" className="text-neutral-500 hover:text-hop-orange underline underline-offset-2 transition-colors">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
