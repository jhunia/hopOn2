'use client';

import React from 'react';
import type { Trip } from '@/types';
import { formatTime, formatGHS } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import {
  Wifi,
  Sparkles,
  Zap,
  ChevronRight,
  Clock,
  MapPin,
  Maximize2,
} from 'lucide-react';

interface TripCardProps {
  trip: Trip;
  onSelect?: (tripId: string) => void;
}

export default function TripCard({ trip, onSelect }: TripCardProps) {
  const isLive = trip.status === 'ON_ROUTE' || trip.status === 'BOARDING';

  return (
    <div
      onClick={onSelect ? () => onSelect(trip.id) : undefined}
      className={`overflow-hidden rounded-2xl bg-white/85 backdrop-blur-3xl border border-white/50 hover:bg-white/95 hover:border-white transition-all shadow-xl group ${onSelect ? 'cursor-pointer hover:-translate-y-1' : ''}`}
    >
      <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Company & Timeline */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            {/* Fake logo container */}
            <div className="w-8 h-8 rounded-lg bg-hop-dark/5 flex items-center justify-center border border-hop-border/30">
              <span className="text-[10px] font-bold text-hop-muted">
                {trip.company?.name.slice(0, 2).toUpperCase() || 'TR'}
              </span>
            </div>
            <span className="text-sm font-bold text-hop-ink">{trip.company?.name}</span>
            {isLive && (
              <Badge variant="live" size="sm" dot>
                {trip.status === 'BOARDING' ? 'BOARDING' : 'LIVE'}
              </Badge>
            )}
          </div>

          {/* Timeline Grid */}
          <div className="flex items-center gap-6">
            {/* Origin Stop */}
            <div className="flex-shrink-0 min-w-[70px]">
              <p className="text-xl font-extrabold text-hop-ink">{formatTime(trip.departureTime)}</p>
              <p className="text-xs font-semibold text-hop-muted truncate max-w-[120px]">
                {trip.route?.origin}
              </p>
            </div>

            {/* Path/Duration Line */}
            <div className="flex-1 flex flex-col items-center justify-center relative min-w-[80px]">
              <span className="text-[10px] font-semibold text-hop-muted mb-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {trip.route?.distanceKm ? `${Math.round(trip.route.distanceKm * 1.5)} min` : '4h 30m'}
              </span>
              <div className="w-full flex items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-hop-orange-mid" />
                <div className="flex-1 h-[2px] border-t-2 border-dashed border-hop-border" />
                <div className="w-1.5 h-1.5 rounded-full bg-hop-green" />
              </div>
              <span className="text-[9px] font-bold text-hop-muted mt-1 uppercase tracking-widest">
                DIRECT
              </span>
            </div>

            {/* Destination Stop */}
            <div className="flex-shrink-0 min-w-[70px] text-right">
              <p className="text-xl font-extrabold text-hop-ink">
                {/* Simulated arrival + 4.5h */}
                {formatTime(
                  new Date(new Date(trip.departureTime).getTime() + 4.5 * 60 * 60 * 1000).toISOString()
                )}
              </p>
              <p className="text-xs font-semibold text-hop-muted truncate max-w-[120px]">
                {trip.route?.destination}
              </p>
            </div>
          </div>
        </div>

        {/* Amenities & Seats Info */}
        <div className="md:border-l border-hop-border/40 md:pl-6 flex flex-row md:flex-col justify-between items-center md:items-end gap-4 min-w-[150px]">
          {/* Amenities */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-hop-bg flex items-center justify-center text-hop-muted hover:text-hop-orange hover:bg-hop-orange-light transition-colors">
              <Wifi className="w-3.5 h-3.5" />
            </div>
            <div className="w-7 h-7 rounded-lg bg-hop-bg flex items-center justify-center text-hop-muted hover:text-hop-orange hover:bg-hop-orange-light transition-colors">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="w-7 h-7 rounded-lg bg-hop-bg flex items-center justify-center text-hop-muted hover:text-hop-orange hover:bg-hop-orange-light transition-colors">
              <Zap className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-semibold text-hop-muted">Available</span>
            <p className="text-sm font-bold text-hop-ink">
              {trip.availableSeats} / {trip.bus?.totalSeats || 44} Seats
            </p>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="border-t md:border-t-0 md:border-l border-hop-border/40 pt-4 md:pt-0 md:pl-6 flex items-center justify-between md:flex-col md:justify-center md:items-end gap-3 min-w-[120px]">
          <div className="text-left md:text-right">
            <span className="text-[10px] font-bold text-hop-muted uppercase tracking-wider">
              One-way
            </span>
            <p className="text-2xl font-black text-hop-orange">
              {formatGHS(trip.baseFareGhs)}
            </p>
          </div>

          {onSelect ? (
            <button
              onClick={() => onSelect(trip.id)}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-hop-orange text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-hop-orange-mid group-hover:shadow-md transition-all cursor-pointer"
            >
              Select
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
