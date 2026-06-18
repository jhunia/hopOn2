'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useAuthStore } from '@/store/auth.store';
import { useActiveBookingStore } from '@/store/activeBooking.store';
import {
  Compass,
  Ticket,
  ArrowRight,
  Info,
  Bus,
  MapPin,
  Clock,
  ChevronDown,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function TrackLookupPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { activeBooking } = useActiveBookingStore();

  const [ticketNo, setTicketNo] = useState('');
  const [searching, setSearching] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const ticketMap: Record<string, string> = {
    'HOP-2045-92': '1',
    'HOP-VIP-90234': 'trip-1',
    'HOP-VIP-88124': 'trip-1',
    '1': '1',
    'TRIP-1': 'trip-1',
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketNo.trim()) {
      toast.error('Please enter a valid ticket number or trip ID.');
      return;
    }
    setSearching(true);
    const sanitized = ticketNo.trim().toUpperCase();
    setTimeout(() => {
      const matchedTripId = ticketMap[sanitized];
      if (matchedTripId) {
        toast.success('Active trip found! Opening live tracker...');
        router.push(`/track/${matchedTripId}`);
      } else {
        toast.error('No active trip found for this ticket. Try one of the test tickets below.');
        setSearching(false);
      }
    }, 800);
  };

  return (
    <div
      className="min-h-screen pt-24 pb-20 text-white selection:bg-hop-orange selection:text-white"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
    >
      <div className="max-w-lg mx-auto px-4">

        {/* ── ACTIVE BOOKING CARD (if logged in + has booking) ─── */}
        {user && activeBooking ? (
          <div className="mb-8 animate-fade-in-up">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-hop-orange/10 flex items-center justify-center mx-auto mb-3">
                <Compass className="w-7 h-7 text-hop-orange animate-spin-slow" />
              </div>
              <h1 className="text-2xl font-black text-hop-ink">Live Bus Tracker</h1>
              <p className="text-sm text-hop-muted mt-1">Your active ride is being tracked</p>
            </div>

            {/* Active Ride Card */}
            <div
              className="relative overflow-hidden rounded-3xl border-2 border-hop-green/30 bg-gradient-to-br from-[#EAF5EE] via-white to-[#FEF0E8] shadow-md cursor-pointer group"
              onClick={() => router.push(`/track/${activeBooking.tripId}`)}
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-hop-green/5 -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-hop-green/10 flex items-center justify-center">
                      <Bus className="w-4 h-4 text-hop-green" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">My Active Ride</p>
                      <p className="text-xs font-bold text-hop-ink">{activeBooking.ticket?.ticketNo}</p>
                    </div>
                  </div>
                  <Badge variant="live" size="sm" dot>
                    {activeBooking.trip?.status === 'BOARDING' ? 'Boarding' : 'Live'}
                  </Badge>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="text-base font-extrabold text-hop-ink">
                    {activeBooking.trip?.route?.origin}
                  </span>
                  <ArrowRight className="w-4 h-4 text-hop-muted flex-shrink-0" />
                  <span className="text-base font-extrabold text-hop-ink">
                    {activeBooking.trip?.route?.destination}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5 text-xs font-semibold text-hop-muted">
                  <span className="flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-hop-orange" />
                    Seat {activeBooking.seat?.seatNumber}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-hop-green" />
                    {activeBooking.trip?.company?.name}
                  </span>
                  {activeBooking.trip?.departureTime && (
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-hop-orange" />
                      {new Date(activeBooking.trip.departureTime).toLocaleTimeString('en-GH', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-hop-muted">Tap to open live map tracker</p>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-hop-green group-hover:gap-2.5 transition-all">
                    Track Now <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Divider + toggle for searching other buses */}
            <div className="mt-6">
              <button
                onClick={() => setShowSearch((v) => !v)}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-hop-muted hover:text-hop-orange transition-colors cursor-pointer"
              >
                Track a different bus
                <ChevronDown className={`w-4 h-4 transition-transform ${showSearch ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        ) : (
          /* ── NO ACTIVE BOOKING — standard header ─────────────── */
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-hop-orange/10 flex items-center justify-center mx-auto mb-4">
              <Compass className="w-8 h-8 text-hop-orange animate-spin-slow" />
            </div>
            <h1 className="text-3xl font-black text-hop-ink tracking-tight">Live Bus Tracker</h1>
            <p className="text-sm text-hop-muted mt-2">
              Enter your booking reference or ticket number to locate your bus on the map.
            </p>
          </div>
        )}

        {/* ── SEARCH PANEL ─────────────────────────────────────── */}
        {(!user || !activeBooking || showSearch) && (
          <Card padding="md" className="border border-neutral-200/80 shadow-lg bg-white animate-fade-in-up">
            <form onSubmit={handleTrack} className="space-y-4">
              <Input
                label="Ticket Reference Number"
                placeholder="e.g. HOP-2045-92"
                value={ticketNo}
                onChange={(e) => setTicketNo(e.target.value)}
                icon={<Ticket className="w-4 h-4 text-hop-muted" />}
                required
              />
              <Button
                type="submit"
                loading={searching}
                className="w-full text-xs font-bold justify-center py-4"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Track Bus Location
              </Button>
            </form>

            <div className="mt-6 pt-4 border-t border-neutral-100 space-y-3">
              <span className="text-[10px] font-black text-hop-muted uppercase tracking-wider block">
                Demo Tickets (Click to autofill)
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'HOP-2045-92 (VIP Kumasi)', val: 'HOP-2045-92' },
                  { label: 'HOP-VIP-90234 (STC Tamale)', val: 'HOP-VIP-90234' },
                ].map((t) => (
                  <button
                    key={t.val}
                    onClick={() => setTicketNo(t.val)}
                    className="px-3 py-1.5 bg-neutral-100 hover:bg-hop-orange-light hover:text-hop-orange text-xs font-bold text-hop-ink rounded-lg transition-colors cursor-pointer"
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 items-start text-[11px] text-hop-muted mt-2 leading-relaxed bg-[#FBFBFC] border border-neutral-100 p-3 rounded-lg">
                <Info className="w-4 h-4 text-hop-orange flex-shrink-0 mt-0.5" />
                <span>
                  Tracking is live for trips with status <strong>BOARDING</strong> or <strong>ON_ROUTE</strong>. Updates every 5 seconds via GPS.
                </span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
