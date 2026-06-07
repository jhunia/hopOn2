'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useActiveBookingStore } from '@/store/activeBooking.store';
import { useAuthStore } from '@/store/auth.store';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import {
  MapPin,
  Ticket,
  Compass,
  ArrowRight,
  Bus,
  Clock,
  X,
} from 'lucide-react';

function useDepartureCountdown(departureTime?: string) {
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!departureTime) return;
    const update = () => {
      const diff = new Date(departureTime).getTime() - Date.now();
      if (diff <= 0) { setLabel('Departed'); return; }
      const h = Math.floor(diff / 3_600_000);
      const m = Math.floor((diff % 3_600_000) / 60_000);
      const s = Math.floor((diff % 60_000) / 1000);
      if (h > 0) setLabel(`${h}h ${m}m away`);
      else if (m > 0) setLabel(`${m}m ${s}s away`);
      else setLabel(`${s}s away`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [departureTime]);

  return label;
}

export default function ActiveRideWidget() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { activeBooking, clearActiveBooking } = useActiveBookingStore();

  const countdown = useDepartureCountdown(activeBooking?.trip?.departureTime);

  if (!user || !activeBooking) return null;

  const trip = activeBooking.trip;
  const status = trip?.status ?? 'CONFIRMED';
  const isLive = status === 'BOARDING' || status === 'ON_ROUTE' || status === 'DEPARTED';
  return (
    <div className="relative overflow-hidden rounded-2xl border border-hop-orange/25 bg-white shadow-lg shadow-neutral-200/50 animate-fade-in-up mb-6 px-4 py-3">
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-hop-orange" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex w-10 h-10 rounded-full bg-hop-orange/10 items-center justify-center flex-shrink-0">
            <Bus className="w-5 h-5 text-hop-orange" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              {isLive ? (
                <Badge variant="live" size="sm" dot className="px-1.5 py-0.5 text-[10px]">
                  {status === 'BOARDING' ? 'Boarding' : 'Live'}
                </Badge>
              ) : (
                <Badge variant="success" size="sm" dot className="px-1.5 py-0.5 text-[10px]">
                  Confirmed
                </Badge>
              )}
              <span className="text-sm font-extrabold text-hop-ink">
                {trip?.route?.origin || activeBooking.boardingStop?.name || 'Origin'} 
                <ArrowRight className="inline w-3 h-3 text-hop-muted mx-1"/> 
                {trip?.route?.destination || activeBooking.dropoffStop?.name || 'Destination'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-hop-muted">
              <span className="text-hop-orange">Seat {activeBooking.seat?.seatNumber || '—'}</span>
              <span className="hidden sm:inline">•</span>
              <span>{trip?.company?.name || 'Operator'}</span>
              {countdown && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-hop-ink"><Clock className="w-3 h-3" /> {countdown}</span>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:flex-shrink-0">
          <Button
            size="sm"
            className="flex-1 sm:flex-none text-xs font-bold bg-hop-green hover:bg-[#40916C] h-9 px-4 border-hop-green"
            onClick={() => router.push(`/track/${activeBooking.tripId}`)}
          >
            Track Bus
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 sm:flex-none text-xs font-bold h-9 px-4 border-hop-border text-hop-ink hover:text-hop-orange hover:border-hop-orange/40"
            onClick={() => router.push(`/bookings/${activeBooking.id}`)}
          >
            Ticket
          </Button>
          <button
            onClick={clearActiveBooking}
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center text-hop-muted hover:text-hop-ink transition-colors cursor-pointer hidden sm:flex"
            title="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
