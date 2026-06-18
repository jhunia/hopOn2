'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useAuthStore } from '@/store/auth.store';
import { Lock, Mail, ArrowRight, Building2, ShieldAlert, KeyRound } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';

const COMPANY_ACCESS_CODE =
  process.env.NEXT_PUBLIC_COMPANY_ACCESS_CODE || 'hopon-company-2026';

type Stage = 'gate' | 'login';

export default function CompanyLoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [stage, setStage] = useState<Stage>('gate');
  const [accessCode, setAccessCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [gateError, setGateError] = useState('');

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGateError('');
    if (accessCode.trim() === COMPANY_ACCESS_CODE) {
      setStage('login');
      toast.success('Access granted. Please sign in.');
    } else {
      setGateError('Invalid access code. Contact your hopOn administrator.');
      toast.error('Access denied.');
      setTimeout(() => router.push('/'), 2000);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1400)),
      {
        loading: 'Authenticating company credentials...',
        success: 'Welcome to the Company Portal!',
        error: 'Authentication failed.',
      }
    ).then(() => {
      login({
        id: 'company-admin-1',
        name: 'VIP Logistics Admin',
        email: email,
        phone: '',
        role: 'COMPANY_ADMIN',
        isVerified: true,
        isSuspended: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }, 'mock-company-jwt-token', 'mock-company-refresh-token');

      router.push('/company/dashboard');
      setLoading(false);
    });
  };

  return (
    <div className="min-h-screen bg-[#0F0F12] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-hop-orange/5 rounded-full blur-3xl" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-hop-dark border border-white/10 mb-4">
          <Building2 className="w-6 h-6 text-hop-orange" />
        </div>
        <Link href="/" className="inline-block flex justify-center mt-1">
          <Image
            src="/hopOn_v4.png"
            alt="hopOn logo"
            width={120}
            height={48}
            className="object-contain brightness-0 invert"
          />
        </Link>
        <h2 className="mt-4 text-xl font-extrabold text-white tracking-tight">
          {stage === 'gate' ? 'Company Portal Access' : 'Company Admin Sign In'}
        </h2>
        <p className="mt-1.5 text-xs text-white/40">
          {stage === 'gate'
            ? 'Enter your company access code to continue'
            : 'Use your company email address and password'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0 relative z-10">
        {stage === 'gate' ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5 backdrop-blur-sm">
            <form onSubmit={handleGateSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/70 uppercase tracking-wider block">
                  Company Access Code
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    placeholder="Enter access code"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-hop-orange/60 focus:ring-1 focus:ring-hop-orange/30 transition-all"
                  />
                </div>
                {gateError && (
                  <p className="text-xs text-red-400 flex items-center gap-1.5 mt-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {gateError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-hop-orange hover:bg-hop-orange/90 text-white text-xs font-bold py-3 rounded-xl transition-all cursor-pointer"
              >
                Verify Access Code
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-center text-[10px] text-white/25">
              Don&apos;t have an access code? Contact your hopOn account manager.
            </p>
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5 backdrop-blur-sm">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/70 uppercase tracking-wider block">
                  Company Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    placeholder="e.g. admin@viplogistics.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-hop-orange/60 focus:ring-1 focus:ring-hop-orange/30 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/70 uppercase tracking-wider block">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-hop-orange/60 focus:ring-1 focus:ring-hop-orange/30 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-hop-orange hover:bg-hop-orange/90 disabled:opacity-60 text-white text-xs font-bold py-3 rounded-xl transition-all cursor-pointer"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Sign In to Company Portal
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <button
              onClick={() => setStage('gate')}
              className="w-full text-center text-[10px] text-white/30 hover:text-white/50 transition-colors cursor-pointer"
            >
              ← Back to access code
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-[10px] text-white/20">
          This portal is for authorised transport companies only.{' '}
          <Link href="/auth/login" className="text-white/35 hover:text-white/50 underline underline-offset-2 transition-colors">
            Passenger login
          </Link>
        </p>
      </div>
    </div>
  );
}
