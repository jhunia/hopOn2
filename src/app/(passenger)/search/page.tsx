'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import type { Trip } from '@/types';
import TripCard from '@/components/passenger/TripCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Calendar,
  Frown,
  MapPin,
} from 'lucide-react';

/* ── Mock data for trip results ──────────────────────────────── */
const mockTrips: Trip[] = [
  {
    id: '1',
    busId: 'bus-1',
    routeId: 'route-1',
    companyId: 'company-1',
    driverId: 'driver-1',
    departureTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    status: 'BOARDING',
    availableSeats: 12,
    baseFareGhs: 80,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    bus: { id: 'bus-1', companyId: 'company-1', plateNumber: 'GT-3052-23', model: 'Scania Marcopolo', totalSeats: 44, seatLayout: { rows: 11, cols: 4 }, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    route: { id: 'route-1', companyId: 'company-1', name: 'Accra to Kumasi Route', origin: 'Accra (Circle)', destination: 'Kumasi (Kejetia)', distanceKm: 270, isActive: true, createdAt: new Date().toISOString() },
    company: { id: 'company-1', name: 'VIP Jeoun', contactPhone: '0244123456', contactEmail: 'vip@vipjeoun.com', address: 'Accra Circle Terminal', status: 'APPROVED', adminId: 'admin-1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  },
  {
    id: '2',
    busId: 'bus-2',
    routeId: 'route-1',
    companyId: 'company-2',
    driverId: 'driver-2',
    departureTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    status: 'SCHEDULED',
    availableSeats: 34,
    baseFareGhs: 75,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    bus: { id: 'bus-2', companyId: 'company-2', plateNumber: 'GS-8912-22', model: 'Yutong Luxury', totalSeats: 45, seatLayout: { rows: 11, cols: 4 }, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    route: { id: 'route-1', companyId: 'company-2', name: 'Accra to Kumasi Route', origin: 'Accra (Circle)', destination: 'Kumasi (Kejetia)', distanceKm: 270, isActive: true, createdAt: new Date().toISOString() },
    company: { id: 'company-2', name: 'Intercity STC', contactPhone: '0200112233', contactEmail: 'stc@stc.com.gh', address: 'Accra STC Terminal', status: 'APPROVED', adminId: 'admin-2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  },
  {
    id: '3',
    busId: 'bus-3',
    routeId: 'route-1',
    companyId: 'company-3',
    driverId: 'driver-3',
    departureTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    status: 'SCHEDULED',
    availableSeats: 8,
    baseFareGhs: 95,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    bus: { id: 'bus-3', companyId: 'company-3', plateNumber: 'GW-4052-24', model: 'Toyota Coaster', totalSeats: 26, seatLayout: { rows: 6, cols: 4 }, isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    route: { id: 'route-1', companyId: 'company-3', name: 'Accra to Kumasi Route', origin: 'Accra (Circle)', destination: 'Kumasi (Kejetia)', distanceKm: 270, isActive: true, createdAt: new Date().toISOString() },
    company: { id: 'company-3', name: 'OA Travel', contactPhone: '0302123456', contactEmail: 'info@oatravel.com', address: 'Kaneshie Terminal', status: 'APPROVED', adminId: 'admin-3', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  },
];

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [origin, setOrigin] = useState(searchParams.get('origin') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [date, setDate] = useState(searchParams.get('date') || new Date().toISOString().split('T')[0]);
  const [activeSort, setActiveSort] = useState<'cheapest' | 'earliest' | 'latest'>('cheapest');
  const [filterCompany, setFilterCompany] = useState<string>('all');

  const filteredTrips = mockTrips
    .filter((trip) => {
      const matchOrigin = !origin || trip.route?.origin.toLowerCase().includes(origin.toLowerCase());
      const matchDest = !destination || trip.route?.destination.toLowerCase().includes(destination.toLowerCase());
      const matchCompany = filterCompany === 'all' || trip.company?.name === filterCompany;
      return matchOrigin && matchDest && matchCompany;
    })
    .sort((a, b) => {
      if (activeSort === 'cheapest') return a.baseFareGhs - b.baseFareGhs;
      if (activeSort === 'earliest') return new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime();
      if (activeSort === 'latest') return new Date(b.departureTime).getTime() - new Date(a.departureTime).getTime();
      return 0;
    });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin) params.set('origin', origin);
    if (destination) params.set('destination', destination);
    if (date) params.set('date', date);
    router.push(`/search?${params.toString()}`);
  };

  const handleSelectTrip = (tripId: string) => {
    router.push(`/trips/${tripId}`);
  };

  return (
    <div
      className="min-h-screen text-white selection:bg-hop-orange selection:text-white pb-20"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
    >
      <div className="relative z-10 pt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-black mb-6 drop-shadow-md">Find your next trip</h1>
        
        {/* Modify Search Panel */}
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-5 shadow-2xl flex flex-col md:flex-row items-center gap-3 mb-8"
        >
          <div className="relative flex-1 w-full">
            <Input
              placeholder="Leaving from..."
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              icon={<MapPin className="w-4 h-4 text-hop-orange" />}
              className="pl-11"
            />
          </div>

          <div className="relative flex-1 w-full">
            <Input
              placeholder="Going to..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              icon={<MapPin className="w-4 h-4 text-hop-green" />}
              className="pl-11"
            />
          </div>

          <div className="relative flex-shrink-0 w-full md:w-44">
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              icon={<Calendar className="w-4 h-4 text-hop-muted" />}
              className="pl-11"
            />
          </div>

          <Button type="submit" size="md" className="w-full md:w-auto px-6 py-3.5 text-xs font-bold" icon={<Search className="w-4 h-4" />}>
            Search
          </Button>
        </form>

        {/* Sort & Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 border-b border-white/20 pb-4">
          {/* Sorting Pills */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'cheapest', label: 'Cheapest' },
              { id: 'earliest', label: 'Earliest' },
              { id: 'latest', label: 'Latest' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSort(tab.id as any)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                  activeSort === tab.id
                    ? 'bg-hop-orange text-white border-hop-orange shadow-md'
                    : 'bg-white/10 text-white/80 border-white/20 hover:bg-white/20 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Filtering selectors */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <SlidersHorizontal className="w-4 h-4 text-white/60" />
            <select
              value={filterCompany}
              onChange={(e) => setFilterCompany(e.target.value)}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg px-3 py-2 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-hop-orange cursor-pointer"
            >
              <option value="all" className="text-hop-ink">All Companies</option>
              <option value="VIP Jeoun" className="text-hop-ink">VIP Jeoun</option>
              <option value="Intercity STC" className="text-hop-ink">Intercity STC</option>
              <option value="OA Travel" className="text-hop-ink">OA Travel</option>
            </select>
          </div>
        </div>

        {/* Header Results Info */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs font-bold text-white/70">
            Found <span className="text-white">{filteredTrips.length}</span> trips available
          </p>
          {origin && destination && (
            <span className="text-xs font-semibold text-white/70 flex items-center gap-1.5">
              {origin} <ArrowRight className="w-3 h-3 text-hop-orange" /> {destination}
            </span>
          )}
        </div>

        {/* Trip list grid */}
        <div className="space-y-4">
          {filteredTrips.length > 0 ? (
            filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} onSelect={handleSelectTrip} />
            ))
          ) : (
            <div className="bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-12 text-center flex flex-col items-center justify-center shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-hop-orange/10 flex items-center justify-center mb-4">
                <Frown className="w-8 h-8 text-hop-orange" />
              </div>
              <h3 className="text-lg font-bold text-hop-ink">No trips found</h3>
              <p className="text-sm text-hop-muted max-w-sm mt-2 leading-relaxed">
                We couldn&apos;t find any schedules matching your criteria. Try adjusting locations, dates, or removing filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-hop-orange border-t-transparent animate-spin" />
      </div>
    }>
      <SearchResultsContent />
    </Suspense>
  );
}
