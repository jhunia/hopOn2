'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatDate, formatTime, formatGHS } from '@/lib/utils';
import type { Booking } from '@/types';
import { Ticket, Calendar, MapPin, ChevronRight, Compass, ArrowRight, Clock } from 'lucide-react';
import ProtectedRoute from '@/components/shared/ProtectedRoute';

const mockBookings: Booking[] = [
  {
    id: 'book-101',
    userId: 'user-1',
    tripId: '1',
    seatId: 'seat-3',
    boardingStopId: 'stop-1',
    dropoffStopId: 'stop-5',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    fareGhs: 80,
    platformFeeGhs: 5,
    qrCode: 'qr-1',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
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
      route: { id: 'route-1', companyId: 'company-1', name: 'Accra to Kumasi', origin: 'Accra Circle', destination: 'Kumasi Kejetia', distanceKm: 270, isActive: true, createdAt: new Date().toISOString() },
      company: { id: 'company-1', name: 'VIP Jeoun', contactPhone: '0244123456', contactEmail: 'vip@vip.com', address: 'Circle', status: 'APPROVED', adminId: 'admin-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    },
    seat: { id: 'seat-3', busId: 'bus-1', seatNumber: 'A3', isWindow: false, createdAt: new Date().toISOString() },
    ticket: { id: 'tkt-1', bookingId: 'book-101', ticketNo: 'HOP-2045-92', issuedAt: new Date().toISOString() },
  },
  {
    id: 'book-102',
    userId: 'user-1',
    tripId: '2',
    seatId: 'seat-15',
    boardingStopId: 'stop-1',
    dropoffStopId: 'stop-4',
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    fareGhs: 60,
    platformFeeGhs: 5,
    qrCode: 'qr-2',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    trip: {
      id: '2',
      busId: 'bus-2',
      routeId: 'route-1',
      companyId: 'company-2',
      departureTime: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'COMPLETED',
      availableSeats: 34,
      baseFareGhs: 75,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      route: { id: 'route-1', companyId: 'company-2', name: 'Accra to Kumasi', origin: 'Accra Circle', destination: 'Kumasi Kejetia', distanceKm: 270, isActive: true, createdAt: new Date().toISOString() },
      company: { id: 'company-2', name: 'STC', contactPhone: '0200112233', contactEmail: 'stc@stc.com', address: 'STC Terminal', status: 'APPROVED', adminId: 'admin-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    },
    seat: { id: 'seat-15', busId: 'bus-2', seatNumber: 'D3', isWindow: true, createdAt: new Date().toISOString() },
    ticket: { id: 'tkt-2', bookingId: 'book-102', ticketNo: 'HOP-1834-01', issuedAt: new Date().toISOString() },
  },
];

export default function BookingsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<'upcoming' | 'past'>('upcoming');

  const upcomingBookings = mockBookings.filter(
    (b) => b.status === 'CONFIRMED' || b.status === 'BOARDED' || b.status === 'PENDING'
  );
  const pastBookings = mockBookings.filter(
    (b) => b.status === 'COMPLETED' || b.status === 'CANCELLED' || b.status === 'REFUNDED'
  );

  const displayedBookings = filter === 'upcoming' ? upcomingBookings : pastBookings;

  return (
    <ProtectedRoute>
      <div
        className="min-h-screen pt-24 pb-20 text-white selection:bg-hop-orange selection:text-white"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">My Bookings</h1>
              <p className="text-sm text-white/60 mt-1">Manage your active passes and trip history</p>
            </div>

          {/* Toggle buttons */}
          <div className="flex border-b border-white/20 sm:border-b-0 bg-white/10 backdrop-blur-md p-1.5 rounded-xl border border-white/20">
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'upcoming'
                  ? 'bg-hop-orange text-white shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Upcoming Trips
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filter === 'past'
                  ? 'bg-hop-orange text-white shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Trip History
            </button>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {displayedBookings.length > 0 ? (
            displayedBookings.map((booking) => {
              const trip = booking.trip;
              return (
                <div
                  key={booking.id}
                  className="overflow-hidden rounded-2xl bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl hover:bg-white/95 hover:shadow-2xl transition-all"
                >
                  <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            booking.status === 'CONFIRMED' || booking.status === 'BOARDED'
                              ? 'success'
                              : booking.status === 'COMPLETED'
                              ? 'neutral'
                              : 'error'
                          }
                          size="sm"
                          dot={booking.status === 'CONFIRMED' || booking.status === 'BOARDED'}
                        >
                          {booking.status}
                        </Badge>
                        <span className="text-xs font-bold text-hop-muted uppercase tracking-wider">
                          Ticket: {booking.ticket?.ticketNo}
                        </span>
                      </div>

                      {/* Route indicators */}
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-hop-ink">{trip?.route?.origin}</span>
                        <ArrowRight className="w-4 h-4 text-hop-orange flex-shrink-0" />
                        <span className="text-lg font-bold text-hop-ink">{trip?.route?.destination}</span>
                      </div>

                      {/* Details row */}
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-hop-muted">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-hop-orange" />
                          {trip?.departureTime ? formatDate(trip.departureTime, 'MMM d, yyyy') : 'N/A'}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-hop-orange" />
                          {trip?.departureTime ? formatTime(trip.departureTime) : 'N/A'}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Ticket className="w-4 h-4 text-hop-green" />
                          Seat {booking.seat?.seatNumber}
                        </span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex sm:items-center gap-3 w-full md:w-auto border-t md:border-t-0 border-hop-border/30 pt-4 md:pt-0">
                      {filter === 'upcoming' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 sm:flex-initial text-xs border-hop-green text-hop-green hover:bg-hop-green-light hover:border-hop-green"
                          icon={<Compass className="w-4 h-4" />}
                          onClick={() => router.push(`/track/${booking.tripId}`)}
                        >
                          Track
                        </Button>
                      )}
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1 sm:flex-initial text-xs"
                        icon={<ChevronRight className="w-4 h-4" />}
                        onClick={() => router.push(`/bookings/${booking.id}`)}
                      >
                        Details
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-12 text-center flex flex-col items-center justify-center shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-hop-orange/10 flex items-center justify-center mb-4">
                <Ticket className="w-8 h-8 text-hop-orange" />
              </div>
              <h3 className="text-lg font-bold text-hop-ink">No bookings found</h3>
              <p className="text-sm text-hop-muted max-w-sm mt-2 leading-relaxed">
                You do not have any {filter} bookings. Once you make a booking, it will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
      </div>
    </ProtectedRoute>
  );
}
