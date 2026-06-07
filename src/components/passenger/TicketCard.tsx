'use client';

import React from 'react';
import type { Booking } from '@/types';
import { formatDate, formatTime, formatGHS } from '@/lib/utils';
import { CalendarDays, Armchair, Navigation, Compass, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface TicketCardProps {
  booking: Booking;
}

export default function TicketCard({ booking }: TicketCardProps) {
  const trip = booking.trip;
  const isConfirmed = booking.status === 'CONFIRMED' || booking.status === 'BOARDED';

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl border border-hop-border/40 overflow-hidden shadow-xl animate-fade-in-up">
      {/* Top Header Card */}
      <div className="bg-hop-dark text-white p-6 relative overflow-hidden">
        {/* Background micro grid */}
        <div className="absolute inset-0 bg-gradient-to-br from-hop-orange/20 to-transparent pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-black text-white/55 uppercase tracking-widest">
              BOARDING PASS
            </span>
            <h3 className="text-lg font-extrabold text-white mt-0.5">
              {trip?.company?.name || 'Transport Service'}
            </h3>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black text-white/55 uppercase tracking-widest">
              TICKET NO
            </span>
            <p className="text-sm font-black text-hop-orange mt-0.5">
              {booking.ticket?.ticketNo || booking.id.slice(0, 8).toUpperCase()}
            </p>
          </div>
        </div>
      </div>

      {/* Main Ticket Grid */}
      <div className="p-6 space-y-6">
        {/* Departure Date/Time */}
        <div className="flex items-center gap-3">
          <CalendarDays className="w-5 h-5 text-hop-orange" />
          <div>
            <p className="text-xs font-bold text-hop-muted">Departure Date</p>
            <p className="text-sm font-extrabold text-hop-ink">
              {trip?.departureTime ? formatDate(trip.departureTime, 'EEEE, MMM d, yyyy') : 'Tomorrow'}
            </p>
          </div>
        </div>

        {/* Origin / Destination Details */}
        <div className="grid grid-cols-2 gap-4 bg-hop-bg rounded-2xl p-4 border border-hop-border/30">
          <div>
            <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
              BOARDING STOP
            </p>
            <p className="text-sm font-black text-hop-ink mt-1 truncate">
              {booking.boardingStop?.name || trip?.route?.origin || 'Accra Stop'}
            </p>
            <p className="text-xs font-semibold text-hop-orange mt-0.5">
              {trip?.departureTime ? formatTime(trip.departureTime) : '10:00 AM'}
            </p>
          </div>
          <div className="border-l border-hop-border/40 pl-4">
            <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
              DROPOFF STOP
            </p>
            <p className="text-sm font-black text-hop-ink mt-1 truncate">
              {booking.dropoffStop?.name || trip?.route?.destination || 'Kumasi Stop'}
            </p>
            <p className="text-xs font-semibold text-hop-green mt-0.5">
              Estimated 4.5h
            </p>
          </div>
        </div>

        {/* Seat / Bus Details */}
        <div className="grid grid-cols-3 gap-3 text-center border-y border-hop-border/30 py-4">
          <div>
            <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
              SEAT
            </p>
            <p className="text-base font-black text-hop-ink mt-0.5 flex items-center justify-center gap-1">
              <Armchair className="w-4 h-4 text-hop-orange" />
              {booking.seat?.seatNumber || 'A1'}
            </p>
          </div>
          <div className="border-x border-hop-border/30">
            <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
              BUS PLATE
            </p>
            <p className="text-base font-black text-hop-ink mt-0.5">
              {trip?.bus?.plateNumber || 'GT-4034-24'}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
              TOTAL FARE
            </p>
            <p className="text-base font-black text-hop-green mt-0.5">
              {formatGHS(booking.fareGhs)}
            </p>
          </div>
        </div>

        {/* QR Code Container with Tear-off Dots design */}
        <div className="flex flex-col items-center justify-center pt-2">
          {booking.status === 'CONFIRMED' ? (
            <div className="relative p-4 bg-hop-bg border border-hop-border rounded-3xl">
              {/* Fake QR barcode mockup if missing */}
              <img
                src={booking.qrCodeImage || 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' + booking.id}
                alt="QR Boarding Ticket"
                className="w-40 h-40 object-contain rounded-xl shadow-inner mix-blend-multiply"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center bg-amber-50 border border-amber-200 rounded-3xl p-6 text-center">
              <AlertCircle className="w-8 h-8 text-amber-500 mb-2" />
              <p className="text-sm font-extrabold text-hop-ink">Pending Confirmation</p>
              <p className="text-xs text-hop-muted mt-1 leading-relaxed">
                Your QR pass will unlock automatically once payment is verified.
              </p>
            </div>
          )}

          {isConfirmed && (
            <Link
              href={`/track/${booking.tripId}`}
              className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-hop-green text-white font-bold text-sm hover:bg-hop-green-mid active:scale-[0.98] transition-all shadow-md cursor-pointer"
            >
              <Compass className="w-4 h-4 animate-spin-slow" />
              Track Bus Location Live
            </Link>
          )}
        </div>
      </div>

      {/* Decorative Ticket Notch Spacer */}
      <div className="relative flex items-center justify-between -my-1 h-3 pointer-events-none">
        <div className="w-4 h-8 rounded-r-full bg-hop-bg border-r border-y border-hop-border/40 -ml-1" />
        <div className="flex-1 h-[2px] border-t-2 border-dashed border-hop-border/40 mx-2" />
        <div className="w-4 h-8 rounded-l-full bg-hop-bg border-l border-y border-hop-border/40 -mr-1" />
      </div>

      {/* Under Ticket Footer */}
      <div className="bg-hop-bg px-6 py-4 flex items-center justify-between text-xs text-hop-muted font-bold">
        <span>GATE CLOSES 10M BEFORE DEPARTURE</span>
        <span className="flex items-center gap-1 text-hop-green">
          <Navigation className="w-3.5 h-3.5" /> Ghana Stop
        </span>
      </div>
    </div>
  );
}
