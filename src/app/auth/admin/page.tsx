'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { Lock, Phone, ArrowRight, ShieldCheck, ShieldAlert, KeyRound } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const ADMIN_ACCESS_CODE =
  process.env.NEXT_PUBLIC_ADMIN_ACCESS_CODE || 'hopon-admin-2026';

type Stage = 'gate' | 'login';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [stage, setStage] = useState<Stage>('gate');
  const [accessCode, setAccessCode] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [gateError, setGateError] = useState('');

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGateError('');
    if (accessCode.trim() === ADMIN_ACCESS_CODE) {
      setStage('login');
      toast.success('Access verified. Proceed to sign in.', { icon: '🔐' });
    } else {
      setGateError('Incorrect access code. This incident has been logged.');
      toast.error('Access denied.');
      setTimeout(() => router.push('/'), 2500);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Verifying administrator credentials...',
        success: 'Welcome, Platform Administrator.',
        error: 'Authentication failed.',
      }
    ).then(() => {
      login({
        id: 'platform-admin-1',
        name: 'Platform Administrator',
        email: 'admin@hopon.com',
        phone: phone,
        role: 'PLATFORM_ADMIN',
        isVerified: true,
        isSuspended: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }, 'mock-admin-jwt-token', 'mock-admin-refresh-token');

      router.push('/admin/dashboard');
      setLoading(false);
    });
  };

  return (
    <div className="min-h-screen bg-[#080810] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-hop-orange/60 to-transparent" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-hop-orange/4 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-red-900/10 rounded-full blur-2xl" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-hop-dark to-black border border-hop-orange/20 mb-4 shadow-lg shadow-hop-orange/10">
          <ShieldCheck className="w-7 h-7 text-hop-orange" />
        </div>
        <p className="text-[10px] font-black text-hop-orange/60 uppercase tracking-[4px] mb-2">Restricted Access</p>
        <h2 className="text-xl font-extrabold text-white tracking-tight">
          {stage === 'gate' ? 'Administrator Authentication' : 'Platform Admin Sign In'}
        </h2>
        <p className="mt-1.5 text-xs text-white/30">
          {stage === 'gate'
            ? 'This area is for platform administrators only'
            : 'Enter your administrator credentials'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm px-4 sm:px-0 relative z-10">
        {stage === 'gate' ? (
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 space-y-5 backdrop-blur-sm shadow-2xl">
            <form onSubmit={handleGateSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/50 uppercase tracking-widest block">
                  Administrator Access Code
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••••••••••"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    required
                    autoComplete="off"
                    className="w-full bg-white/5 border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/15 focus:outline-none focus:border-hop-orange/50 focus:ring-1 focus:ring-hop-orange/20 transition-all font-mono tracking-widest"
                  />
                </div>
                {gateError && (
                  <p className="text-xs text-red-400/80 flex items-center gap-1.5 mt-1 bg-red-900/20 rounded-lg px-3 py-2 border border-red-900/30">
                    <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
                    {gateError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-hop-orange hover:bg-hop-orange/90 text-white text-xs font-bold py-3.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-hop-orange/20"
              >
                Verify Identity
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 space-y-5 backdrop-blur-sm shadow-2xl">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/50 uppercase tracking-widest block">
                  Administrator Phone Number
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    placeholder="e.g. 0244000000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/15 focus:outline-none focus:border-hop-orange/50 focus:ring-1 focus:ring-hop-orange/20 transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-white/50 uppercase tracking-widest block">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/15 focus:outline-none focus:border-hop-orange/50 focus:ring-1 focus:ring-hop-orange/20 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-hop-orange hover:bg-hop-orange/90 disabled:opacity-50 text-white text-xs font-bold py-3.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-hop-orange/20"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Access Control Panel
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <button
              onClick={() => setStage('gate')}
              className="w-full text-center text-[10px] text-white/20 hover:text-white/40 transition-colors cursor-pointer"
            >
              ← Back to verification
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-[9px] text-white/15 uppercase tracking-widest">
          Unauthorized access is prohibited and monitored
        </p>
      </div>
    </div>
  );
}
