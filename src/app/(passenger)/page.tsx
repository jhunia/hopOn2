'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import {
  CalendarDays,
  Search,
  QrCode,
  Navigation,
  Shuffle,
  ArrowRight,
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin) params.set('origin', origin);
    if (destination) params.set('destination', destination);
    if (date) params.set('date', date);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-hop-bg text-hop-ink font-sans selection:bg-hop-orange selection:text-white">

      {/* ─── HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/luxury-hero.png"
            alt="Luxury Coach Highway"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Cinematic overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-10 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-20 items-center">

            {/* Left — Copy */}
            <div className="animate-fade-in-up text-center lg:text-left flex flex-col items-center lg:items-start">
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-white/60 mb-2 sm:mb-5">
                Premium Intercity Travel
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight drop-shadow-sm">
                Your journey,<br className="hidden lg:block" />{' '}
                <span className="text-hop-orange">elevated.</span>
              </h1>
              <p className="hidden sm:block mt-5 sm:mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-md font-medium drop-shadow-sm">
                Book premium bus seats across Ghana, track your ride live, and travel with complete peace of mind.
              </p>

              {/* Quick-links */}
              <div className="hidden sm:flex items-center justify-center lg:justify-start gap-6 mt-8 sm:mt-10">
                <button
                  onClick={() => router.push('/search')}
                  className="group flex items-center gap-2 text-sm font-bold text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  Browse all trips
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </button>
                <button
                  onClick={() => router.push('/track')}
                  className="group flex items-center gap-2 text-sm font-bold text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  Track a bus
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </button>
              </div>
            </div>

            {/* Right — Search Card */}
            <div className="animate-fade-in-up mt-2 lg:mt-0" style={{ animationDelay: '0.15s' }}>
              <form
                onSubmit={handleSearch}
                className="bg-white/85 backdrop-blur-3xl border border-white/50 rounded-[28px] lg:rounded-[32px] p-5 sm:p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] space-y-3 sm:space-y-5 relative overflow-hidden"
              >
                {/* Subtle shine effect */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

                <div className="hidden sm:block text-center lg:text-left">
                  <h3 className="text-2xl sm:text-3xl font-black text-hop-ink tracking-tight">
                    Where to?
                  </h3>
                  <p className="text-xs sm:text-sm text-hop-muted font-medium mt-1">
                    VIP · STC · OA Travel · VVIP and more
                  </p>
                </div>

                {/* Origin / Destination */}
                <div className="space-y-2 sm:space-y-3 relative sm:pt-2">
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border-2 border-hop-ink transition-transform group-focus-within:scale-110" />
                    <input
                      type="text"
                      placeholder="Leaving from"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-4 bg-white/60 border border-white/80 rounded-xl sm:rounded-2xl text-sm sm:text-base text-hop-ink placeholder:text-neutral-500 font-semibold focus:outline-none focus:bg-white focus:border-hop-ink focus:ring-4 focus:ring-hop-ink/5 transition-all shadow-sm"
                    />
                  </div>

                  {/* Swap */}
                  <button
                    type="button"
                    onClick={() => {
                      setOrigin(destination);
                      setDestination(origin);
                    }}
                    className="absolute right-3 sm:right-4 top-[calc(50%+2px)] sm:top-[calc(50%+4px)] -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-white border border-neutral-200 rounded-full flex items-center justify-center text-hop-ink hover:bg-neutral-50 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
                  >
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-90" />
                  </button>

                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-sm bg-hop-ink transition-transform group-focus-within:scale-110" />
                    <input
                      type="text"
                      placeholder="Going to"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full pl-10 sm:pl-11 pr-4 py-3 sm:py-4 bg-white/60 border border-white/80 rounded-xl sm:rounded-2xl text-sm sm:text-base text-hop-ink placeholder:text-neutral-500 font-semibold focus:outline-none focus:bg-white focus:border-hop-ink focus:ring-4 focus:ring-hop-ink/5 transition-all shadow-sm"
                    />
                  </div>
                </div>

                {/* Date */}
                <div className="relative group">
                  <div className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-hop-ink transition-transform group-focus-within:scale-110">
                    <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-white/60 border border-white/80 rounded-xl sm:rounded-2xl text-sm sm:text-base text-hop-ink font-semibold focus:outline-none focus:bg-white focus:border-hop-ink focus:ring-4 focus:ring-hop-ink/5 transition-all shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 sm:gap-2.5 bg-hop-ink text-white font-bold text-sm sm:text-base py-3 sm:py-4 mt-1 sm:mt-2 rounded-xl sm:rounded-2xl hover:bg-neutral-800 active:scale-[0.98] transition-all cursor-pointer shadow-[0_8px_16px_-4px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_20px_-4px_rgba(0,0,0,0.4)]"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                  Search Buses
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <div className="w-5 h-8 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ─── VALUE PROPOSITIONS & CTA COMBINED ─────────────────── */}
      <div className="relative overflow-hidden border-t border-white/10">
        {/* Shared Background */}
        <div className="absolute inset-0 z-0">
          <Image src="/images/cta-bg.png" alt="Sunset Highway" fill className="object-cover" />
          <div className="absolute inset-0 bg-neutral-900/80 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent" />
        </div>

        {/* ─── VALUE PROPOSITIONS ─────────────────────────────────── */}
        <section className="relative z-10 py-12 lg:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center mb-10 lg:mb-12 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-hop-orange/20 border border-hop-orange/30 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-hop-orange mb-3 shadow-sm">
                <QrCode className="w-3.5 h-3.5" />
                Why hopOn
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-[1.1] tracking-tight">
                Everything you need<br className="hidden sm:block" />
                to <span className="text-hop-orange drop-shadow-sm">travel smarter.</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4 lg:gap-5">
              {[
                {
                  icon: <QrCode className="w-5 h-5" />,
                  title: 'Book in Seconds',
                  desc: 'Search routes, pick your exact seat, and pay securely. Your digital QR ticket arrives instantly.',
                  color: 'from-hop-orange to-orange-400',
                  linkColor: 'text-hop-orange hover:text-orange-400',
                  link: '/about',
                },
                {
                  icon: <Navigation className="w-5 h-5" />,
                  title: 'Track Live',
                  desc: 'Watch your bus on a real-time map. Get accurate ETAs to every stop so you know exactly when to head out.',
                  color: 'from-[#2D6A4F] to-[#52B788]',
                  linkColor: 'text-[#52B788] hover:text-[#74c69d]',
                  link: '/track',
                },
                {
                  icon: <Shuffle className="w-5 h-5" />,
                  title: 'Join In-Transit',
                  desc: 'See buses on route with empty seats. Book and board at upcoming stops — no waiting for the next departure.',
                  color: 'from-[#F59E0B] to-[#FCD34D]',
                  linkColor: 'text-[#FCD34D] hover:text-[#fde68a]',
                  link: '/about',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  onClick={() => router.push(item.link)}
                  className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 lg:p-6 shadow-lg hover:shadow-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col cursor-pointer"
                >
                  {/* Hover line at bottom */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                  />

                  <div className="w-10 h-10 mb-4 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-medium flex-grow mb-4">
                    {item.desc}
                  </p>
                  <div
                    className={`inline-flex items-center gap-1 text-xs font-bold mt-auto transition-all duration-300 ${item.linkColor} group-hover:gap-2`}
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ───────────────────────────────────────────────── */}
        <section className="relative z-10 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
            <div className="relative inline-block mb-3">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] drop-shadow-2xl tracking-tight relative z-10">
                Ready to <span className="text-hop-orange">hopOn?</span>
              </h2>
              {/* Driving bus emoji */}
              <div className="absolute -top-10 left-0 text-3xl sm:text-4xl animate-drive-bus drop-shadow-xl z-20">
                🚌
              </div>
            </div>
            <p className="mt-4 text-white/90 text-base sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              Join thousands of travelers experiencing the future of intercity transport in Ghana. Download the app today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">
              <Button onClick={() => router.push('/search')} size="lg" variant="primary" className="min-w-[220px] h-14 text-base shadow-xl shadow-hop-orange/20">
                Book a Trip Now
              </Button>
              <Button onClick={() => toast.success('App download coming soon!')} variant="outline" size="lg" className="min-w-[220px] h-14 text-base border-white/40 text-white backdrop-blur-md bg-white/5 hover:bg-white/20 hover:border-white hover:text-white transition-all shadow-lg">
                Download the App
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
