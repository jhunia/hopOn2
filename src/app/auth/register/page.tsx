'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { Mail, Phone, Lock, User, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Creating your account...',
        success: 'Registration successful! Please sign in.',
        error: 'Failed to register account.',
      }
    ).then(() => {
      setLoading(false);
      router.push('/auth/login');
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
        <h2 className="mt-6 text-2xl font-extrabold text-hop-ink tracking-tight">Create your account</h2>
        <p className="mt-1.5 text-xs text-hop-muted">Start booking and tracking bus trips in seconds</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <Card padding="md" className="space-y-6 shadow-md border border-neutral-200/80">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="e.g. Akwasi Mensah"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              icon={<User className="w-4 h-4 text-hop-muted" />}
            />

            <Input
              label="Phone Number"
              placeholder="e.g. 0244123456"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              icon={<Phone className="w-4 h-4 text-hop-muted" />}
            />

            <Input
              label="Email Address (Optional)"
              placeholder="e.g. akwasi@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4 text-hop-muted" />}
            />

            <Input
              label="Password"
              placeholder="Create a strong password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              icon={<Lock className="w-4 h-4 text-hop-muted" />}
            />

            <p className="text-[10px] text-hop-muted leading-relaxed">
              By clicking Register, you agree to our Terms of Service and Privacy Policy. MTN/Telecel verification may occur during dynamic bookings.
            </p>

            <Button type="submit" loading={loading} className="w-full text-xs font-bold" icon={<ArrowRight className="w-4 h-4" />}>
              Create Account
            </Button>
          </form>

          <div className="text-center text-xs text-hop-muted pt-2 border-t border-neutral-100">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-hop-orange font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
