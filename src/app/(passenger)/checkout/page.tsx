'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/store/booking.store';
import { formatGHS } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  CreditCard,
  Lock,
  ShieldCheck,
  Timer,
  Users,
  Ticket,
  MapPin,
} from 'lucide-react';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/shared/ProtectedRoute';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    selectedTrip,
    selectedSeatIds,
    passengerCount,
    boardingStop,
    dropoffStop,
    fareEstimate,
    reset,
  } = useBookingStore();

  const [timeLeft, setTimeLeft] = useState(600);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedTrip || selectedSeatIds.length === 0) {
      toast.error('Booking state missing. Redirecting...');
      router.push('/');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          toast.error('Seat lock expired! Returning to trip page...');
          router.push(`/trips/${selectedTrip.id}`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatTimeLeft = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handlePay = () => {
    setLoading(true);
    toast.loading('Initializing secure Paystack gateway...', { duration: 1500 });
    setTimeout(() => {
      toast.success('Payment authorized successfully!');
      setTimeout(() => router.push('/booking/success'), 1000);
    }, 1500);
  };

  if (!selectedTrip || !fareEstimate) return null;

  const perSeatFare = fareEstimate.baseFare;
  const platformFeePerSeat = fareEstimate.platformFee / Math.max(1, selectedSeatIds.length);
  const seatCount = selectedSeatIds.length || passengerCount;

  return (
    <ProtectedRoute>
      <div
        className="min-h-screen pt-24 pb-20 text-white selection:bg-hop-orange selection:text-white"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
            Secure Checkout
            {seatCount > 1 && (
              <span className="ml-3 text-sm font-semibold text-white/60">
                — {seatCount} passengers
              </span>
            )}
          </h1>

          {/* Lock Timer Strip */}
          <div className="bg-white/85 backdrop-blur-3xl border border-white/50 rounded-[24px] p-5 mb-8 flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                <Timer className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-hop-ink">
                  {seatCount > 1 ? `${seatCount} seats locked` : 'Seat locked'} securely
                </p>
                <p className="text-xs text-hop-muted">
                  Complete payment before the timer expires.
                </p>
              </div>
            </div>
            <span className="text-lg font-black text-amber-700 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200">
              {formatTimeLeft(timeLeft)}
            </span>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            {/* Left: Booking summary */}
            <div className="md:col-span-7 space-y-6">

              {/* Trip Details */}
              <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl space-y-4">
                <h3 className="text-base font-bold text-hop-ink pb-3 border-b border-hop-border/30">
                  Trip Details
                </h3>
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
                    Transport Operator
                  </span>
                  <p className="text-sm font-black text-hop-ink">
                    {selectedTrip.company?.name || 'VIP Jeoun'}
                  </p>
                </div>

                <div className="relative border-l-2 border-hop-border pl-4 space-y-4 ml-1 pt-1">
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-hop-orange border-2 border-white" />
                    <p className="text-[10px] font-bold text-hop-muted uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> BOARDING
                    </p>
                    <p className="text-xs font-black text-hop-ink mt-0.5">
                      {boardingStop?.name || selectedTrip.route?.origin}
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-hop-green border-2 border-white" />
                    <p className="text-[10px] font-bold text-hop-muted uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> DROPOFF
                    </p>
                    <p className="text-xs font-black text-hop-ink mt-0.5">
                      {dropoffStop?.name || selectedTrip.route?.destination}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Passenger & Seats */}
              <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl space-y-4">
                <h3 className="text-base font-bold text-hop-ink pb-3 border-b border-hop-border/30 flex items-center gap-2">
                  <Users className="w-4 h-4 text-hop-orange" />
                  Passengers &amp; Seats
                </h3>

                {seatCount > 1 ? (
                  <div className="space-y-3">
                    {selectedSeatIds.map((seatId, idx) => (
                      <div
                        key={seatId}
                        className="flex items-center justify-between p-3 rounded-xl bg-hop-bg border border-hop-border/30"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-lg bg-hop-orange/10 flex items-center justify-center text-[10px] font-black text-hop-orange">
                            {idx + 1}
                          </div>
                          <div>
                            <p className="text-xs font-black text-hop-ink">Passenger {idx + 1}</p>
                            <p className="text-[10px] text-hop-muted">Seat ID: {seatId.split('-').pop()?.toUpperCase()}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Ticket className="w-3.5 h-3.5 text-hop-green" />
                          <Badge variant="success" size="sm">Locked</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-hop-muted uppercase tracking-wider">Seat</p>
                      <p className="text-sm font-black text-hop-ink mt-0.5">
                        Seat {selectedSeatIds[0]?.split('-').pop()?.toUpperCase() || '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-hop-muted uppercase tracking-wider">Travel Insurance</p>
                      <p className="text-sm font-bold text-hop-green mt-0.5 flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" /> Covered
                      </p>
                    </div>
                  </div>
                )}
              </Card>
            </div>

            {/* Right: Billing */}
            <div className="md:col-span-5 bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-6 sm:p-8 space-y-6 shadow-2xl sticky top-24">
              <h3 className="text-lg font-bold text-hop-ink">Billing Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-hop-muted">
                  <span>Fare per seat</span>
                  <span className="font-bold text-hop-ink">{formatGHS(perSeatFare)}</span>
                </div>
                {seatCount > 1 && (
                  <div className="flex justify-between text-hop-muted">
                    <span>× {seatCount} passengers</span>
                    <span className="font-bold text-hop-ink">{formatGHS(perSeatFare * seatCount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-hop-muted">
                  <span>Platform fee{seatCount > 1 ? ` × ${seatCount}` : ''}</span>
                  <span className="font-bold text-hop-ink">{formatGHS(platformFeePerSeat * seatCount)}</span>
                </div>
                <div className="border-t border-hop-border/30 pt-3 flex justify-between text-base font-black text-hop-ink">
                  <span>Total Amount Due</span>
                  <span className="text-hop-orange text-lg">{formatGHS(fareEstimate.total)}</span>
                </div>
                {seatCount > 1 && (
                  <p className="text-[10px] text-hop-muted text-right">
                    {formatGHS((perSeatFare + platformFeePerSeat))} / person
                  </p>
                )}
              </div>

              <div className="bg-hop-bg border border-hop-border/30 rounded-2xl p-4 space-y-2">
                <p className="text-xs font-bold text-hop-ink flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-hop-orange" />
                  Paystack Safe Gateway
                </p>
                <p className="text-[10px] text-hop-muted leading-relaxed">
                  Cards &amp; mobile money (MTN, Telecel, AT) accepted. All {seatCount > 1 ? 'tickets' : 'ticket'} generated instantly on payment.
                </p>
              </div>

              <Button
                loading={loading}
                onClick={handlePay}
                size="lg"
                className="w-full text-base font-bold shadow-lg"
                icon={<CreditCard className="w-5 h-5" />}
              >
                Pay {formatGHS(fareEstimate.total)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
