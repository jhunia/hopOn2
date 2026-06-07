'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/store/booking.store';
import { useActiveBookingStore } from '@/store/activeBooking.store';
import TicketCard from '@/components/passenger/TicketCard';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import type { Booking } from '@/types';
import { CheckCircle2, Map, Ticket, Users } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BookingSuccessPage() {
  const router = useRouter();
  const { selectedTrip, selectedSeatIds, boardingStop, dropoffStop, fareEstimate, reset } =
    useBookingStore();
  const { setActiveBooking } = useActiveBookingStore();
  const [bookings, setBookings] = useState<Booking[]>([]);

  const seatCount = selectedSeatIds.length || 1;

  useEffect(() => {
    if (selectedTrip) {
      // Generate one booking record per seat
      const generated: Booking[] = selectedSeatIds.length > 0
        ? selectedSeatIds.map((seatId, idx) => ({
            id: `book-${490000 + idx}`,
            userId: 'user-1',
            tripId: selectedTrip.id,
            seatId,
            boardingStopId: boardingStop?.id || 'stop-1',
            dropoffStopId: dropoffStop?.id || 'stop-5',
            status: 'CONFIRMED' as const,
            paymentStatus: 'PAID' as const,
            fareGhs: fareEstimate ? fareEstimate.baseFare : 120,
            platformFeeGhs: fareEstimate ? fareEstimate.platformFee / seatCount : 5,
            qrCode: `booking-qr-${seatId}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            trip: selectedTrip,
            boardingStop: boardingStop || undefined,
            dropoffStop: dropoffStop || undefined,
            seat: {
              id: seatId,
              busId: selectedTrip.busId,
              seatNumber: seatId.split('-').pop()?.toUpperCase() || `S${idx + 1}`,
              isWindow: false,
              createdAt: new Date().toISOString(),
            },
            ticket: {
              id: `tkt-${820 + idx}`,
              bookingId: `book-${490000 + idx}`,
              ticketNo: `HOP-${2490 + idx}-${24 + idx}`,
              issuedAt: new Date().toISOString(),
            },
          }))
        : [{
            id: 'book-490000',
            userId: 'user-1',
            tripId: selectedTrip.id,
            seatId: 'seat-1',
            boardingStopId: boardingStop?.id || 'stop-1',
            dropoffStopId: dropoffStop?.id || 'stop-5',
            status: 'CONFIRMED' as const,
            paymentStatus: 'PAID' as const,
            fareGhs: fareEstimate?.fare || 120,
            platformFeeGhs: fareEstimate?.platformFee || 5,
            qrCode: 'booking-qr-fallback',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            trip: selectedTrip,
            boardingStop: boardingStop || undefined,
            dropoffStop: dropoffStop || undefined,
            seat: {
              id: 'seat-1',
              busId: selectedTrip.busId,
              seatNumber: 'A1',
              isWindow: true,
              createdAt: new Date().toISOString(),
            },
            ticket: {
              id: 'tkt-8201',
              bookingId: 'book-490000',
              ticketNo: 'HOP-2490-24',
              issuedAt: new Date().toISOString(),
            },
          }];

      setBookings(generated);

      // Save the primary booking as the active ride for the homepage widget
      setActiveBooking(generated[0]);

      toast.success(
        seatCount > 1
          ? `${seatCount} boarding passes generated! 🎫`
          : 'Your boarding pass is ready! 🎫',
        { duration: 3000 }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFinish = () => {
    reset();
    router.push('/');
  };

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-hop-orange border-t-transparent animate-spin" />
      </div>
    );
  }

  const primaryBooking = bookings[0];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-hop-bg">
      <div className="max-w-xl mx-auto px-4 sm:px-6lg:px-8 text-center space-y-8 animate-fade-in-up">

        {/* Success header */}
        <div className="space-y-3">
          <div className="w-16 h-16 rounded-full bg-hop-green/10 flex items-center justify-center mx-auto text-hop-green border border-hop-green/30 shadow-md">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <Badge variant="success" size="md">
            Payment Verified & Confirmed
          </Badge>
          <h1 className="text-3xl font-extrabold text-hop-ink">
            {seatCount > 1 ? `All ${seatCount} seats secured!` : "You're good to go!"}
          </h1>
          <p className="text-sm text-hop-muted max-w-sm mx-auto leading-relaxed">
            {seatCount > 1
              ? `${seatCount} digital boarding passes have been generated. Each passenger presents their own QR code when boarding.`
              : 'Your seat is secured. Present the digital QR boarding pass to the driver when boarding.'}
          </p>
        </div>

        {/* Ticket(s) */}
        {bookings.length > 1 ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 justify-center text-xs font-bold text-hop-muted">
              <Users className="w-4 h-4" />
              {bookings.length} Boarding Passes
            </div>
            {bookings.map((booking, idx) => (
              <div key={booking.id} className="relative">
                <div className="absolute -top-2 left-4 px-2 py-0.5 bg-hop-orange text-white text-[10px] font-black rounded-full z-10">
                  Passenger {idx + 1}
                </div>
                <TicketCard booking={booking} />
              </div>
            ))}
          </div>
        ) : (
          <TicketCard booking={primaryBooking} />
        )}

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Button
            onClick={handleFinish}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto min-w-[180px] text-xs font-black rounded-2xl"
          >
            Return Home
          </Button>
          <Button
            onClick={() => router.push(`/track/${primaryBooking.tripId}`)}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto min-w-[200px] text-xs font-black rounded-2xl shadow-lg bg-hop-green hover:bg-[#40916C] border-hop-green"
            icon={<Map className="w-4 h-4" />}
          >
            Track Live Bus
          </Button>
          <Button
            onClick={() => router.push('/bookings')}
            variant="ghost"
            size="lg"
            className="w-full sm:w-auto min-w-[160px] text-xs font-black rounded-2xl"
            icon={<Ticket className="w-4 h-4" />}
          >
            My Bookings
          </Button>
        </div>
      </div>
    </div>
  );
}
