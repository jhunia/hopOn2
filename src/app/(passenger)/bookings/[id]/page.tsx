'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import TicketCard from '@/components/passenger/TicketCard';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatGHS, formatDate, formatTime } from '@/lib/utils';
import type { Booking } from '@/types';
import { ArrowLeft, Clock, ShieldCheck, Mail, Info, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.id as string;
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    // Generate mock details for selected booking
    setBooking({
      id: bookingId,
      userId: 'user-1',
      tripId: '1',
      seatId: 'seat-3',
      boardingStopId: 'stop-1',
      dropoffStopId: 'stop-5',
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      fareGhs: 80,
      platformFeeGhs: 5,
      qrCode: 'qr-data',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      trip: {
        id: '1',
        busId: 'bus-1',
        routeId: 'route-1',
        companyId: 'company-1',
        departureTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        status: 'BOARDING',
        availableSeats: 12,
        baseFareGhs: 80,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        bus: { id: 'bus-1', companyId: 'company-1', plateNumber: 'GT-3052-23', model: 'Scania Marcopolo Tourer', totalSeats: 44, seatLayout: { rows: 11, cols: 4 }, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
        route: { id: 'route-1', companyId: 'company-1', name: 'Accra to Kumasi', origin: 'Accra Circle Terminal', destination: 'Kumasi Kejetia Terminal', distanceKm: 270, isActive: true, createdAt: new Date().toISOString() },
        company: { id: 'company-1', name: 'VIP Jeoun Logistics', contactPhone: '0244123456', contactEmail: 'vip@vipjeoun.com', address: 'Circle', status: 'APPROVED', adminId: 'admin-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      },
      seat: { id: 'seat-3', busId: 'bus-1', seatNumber: 'A3', isWindow: false, createdAt: new Date().toISOString() },
      ticket: { id: 'tkt-1', bookingId: bookingId, ticketNo: 'HOP-2045-92', issuedAt: new Date().toISOString() },
    });
  }, [bookingId]);

  const handleRequestRefund = () => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Processing refund request...',
        success: 'Refund request submitted! We will email you details shortly.',
        error: 'Error processing refund.',
      }
    );
  };

  if (!booking) return null;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-hop-bg">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-hop-muted hover:text-hop-orange transition-colors cursor-pointer mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Bookings
        </button>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Boarding Pass */}
          <div className="lg:col-span-6">
            <TicketCard booking={booking} />
          </div>

          {/* Right Column: Invoice & Instructions */}
          <div className="lg:col-span-6 space-y-6">
            {/* Invoice Breakdown */}
            <Card padding="md" className="space-y-4">
              <h3 className="text-base font-bold text-hop-ink pb-3 border-b border-hop-border/30 flex items-center gap-2">
                <FileText className="w-4 h-4 text-hop-orange" />
                Receipt & Invoice
              </h3>
              <div className="space-y-2 text-xs font-semibold text-hop-muted">
                <div className="flex justify-between">
                  <span>Booking Reference</span>
                  <span className="text-hop-ink font-bold">{booking.id.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Gateway</span>
                  <span className="text-hop-ink font-bold">Paystack (Momo)</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Status</span>
                  <Badge variant="success" size="sm">
                    {booking.paymentStatus}
                  </Badge>
                </div>
                <div className="border-t border-hop-border/30 pt-3 flex justify-between text-sm font-black text-hop-ink">
                  <span>Amount Paid</span>
                  <span className="text-hop-green">{formatGHS(booking.fareGhs)}</span>
                </div>
              </div>
            </Card>

            {/* Travel Information */}
            <Card padding="md" className="space-y-4">
              <h3 className="text-base font-bold text-hop-ink pb-3 border-b border-hop-border/30 flex items-center gap-2">
                <Info className="w-4 h-4 text-hop-orange" />
                Travel Guidelines
              </h3>
              <ul className="space-y-3 text-xs text-hop-muted leading-relaxed">
                <li className="flex gap-2">
                  <span className="text-hop-orange font-bold">•</span>
                  <span>Please arrive at the terminal at least **30 minutes** prior to departure to scan your QR code.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-hop-orange font-bold">•</span>
                  <span>Each passenger is allowed **1 hand luggage** and **1 large suitcase** in the trunk.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-hop-orange font-bold">•</span>
                  <span>Seats are locked to your selection. Changing seats is only permitted with driver approval.</span>
                </li>
              </ul>
            </Card>

            {/* Actions Panel */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Button
                variant="outline"
                size="md"
                className="w-full flex-1 text-xs border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
                onClick={handleRequestRefund}
              >
                Request Refund / Cancel
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="w-full flex-1 text-xs"
                icon={<Mail className="w-4 h-4" />}
                onClick={() => toast.success('Ticket resent to your email address.')}
              >
                Resend Ticket
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
