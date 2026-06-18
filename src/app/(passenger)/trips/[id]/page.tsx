'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { Trip, RouteStop } from '@/types';
import SeatMap from '@/components/passenger/SeatMap';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { formatTime, formatGHS } from '@/lib/utils';
import { useBookingStore } from '@/store/booking.store';
import { generateSeats, BUS_CONFIGS, getFare } from '@/lib/busLayouts';
import type { BusLayoutType } from '@/lib/busLayouts';
import {
  ArrowLeft,
  Calendar,
  Compass,
  MapPin,
  Sparkles,
  Timer,
  Users,
  Plus,
  Minus,
  Info,
} from 'lucide-react';
import toast from 'react-hot-toast';

/* ── MOCK TRIP ROSTER ────────────────────────────────────────── */
interface MockTrip extends Trip {
  layoutType: BusLayoutType;
  isExecutive: boolean;
  stops: RouteStop[];
}

const MOCK_TRIPS: Record<string, MockTrip> = {
  '1': {
    id: '1',
    busId: 'bus-vip-01',
    routeId: 'route-1',
    companyId: 'company-vip',
    driverId: 'driver-1',
    departureTime: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
    status: 'BOARDING',
    availableSeats: 18,
    baseFareGhs: getFare('Accra', 'Kumasi', true), // GHS 150 exec
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    layoutType: 'vip_yutong_49',
    isExecutive: true,
    bus: {
      id: 'bus-vip-01',
      companyId: 'company-vip',
      plateNumber: 'GT-3052-23',
      model: 'Yutong ZK6127H',
      totalSeats: 49,
      seatLayout: { rows: 11, cols: 4 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    route: {
      id: 'route-1',
      companyId: 'company-vip',
      name: 'Accra to Kumasi Route',
      origin: 'Accra (Circle)',
      destination: 'Kumasi (Kejetia)',
      distanceKm: 270,
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    company: {
      id: 'company-vip',
      name: 'VIP Jeoun Transport',
      contactPhone: '0244123456',
      contactEmail: 'vip@vipjeoun.com',
      address: 'Accra Circle Terminal',
      status: 'APPROVED',
      adminId: 'admin-1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    stops: [
      { id: 's1', routeId: 'route-1', name: 'Accra Circle Terminal', sequenceNo: 1, distanceFromOriginKm: 0,   estimatedMinutesFromOrigin: 0,   latitude: 5.556, longitude: -0.206 },
      { id: 's2', routeId: 'route-1', name: 'Nsawam Junction',        sequenceNo: 2, distanceFromOriginKm: 40,  estimatedMinutesFromOrigin: 45,  latitude: 5.808, longitude: -0.350 },
      { id: 's3', routeId: 'route-1', name: 'Suhum Bypass',           sequenceNo: 3, distanceFromOriginKm: 75,  estimatedMinutesFromOrigin: 90,  latitude: 6.041, longitude: -0.452 },
      { id: 's4', routeId: 'route-1', name: 'Nkawkaw Bypass',         sequenceNo: 4, distanceFromOriginKm: 160, estimatedMinutesFromOrigin: 180, latitude: 6.552, longitude: -0.768 },
      { id: 's5', routeId: 'route-1', name: 'Kumasi Kejetia Terminal', sequenceNo: 5, distanceFromOriginKm: 270, estimatedMinutesFromOrigin: 270, latitude: 6.698, longitude: -1.624 },
    ],
  },
  'trip-1': {
    id: 'trip-1',
    busId: 'bus-stc-01',
    routeId: 'route-2',
    companyId: 'company-stc',
    driverId: 'driver-2',
    departureTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
    status: 'SCHEDULED',
    availableSeats: 32,
    baseFareGhs: getFare('Accra', 'Tamale', false), // GHS 290 standard
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    layoutType: 'stc_scania_56',
    isExecutive: false,
    bus: {
      id: 'bus-stc-01',
      companyId: 'company-stc',
      plateNumber: 'AS-7741-21',
      model: 'Scania K410 EB',
      totalSeats: 56,
      seatLayout: { rows: 14, cols: 4 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    route: {
      id: 'route-2',
      companyId: 'company-stc',
      name: 'Accra to Tamale Route',
      origin: 'Accra (STC Terminal)',
      destination: 'Tamale (Central)',
      distanceKm: 640,
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    company: {
      id: 'company-stc',
      name: 'Intercity STC',
      contactPhone: '0302221912',
      contactEmail: 'stc@stc.gov.gh',
      address: 'STC Terminal, Accra',
      status: 'APPROVED',
      adminId: 'admin-2',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    stops: [
      { id: 't1', routeId: 'route-2', name: 'Accra STC Terminal',   sequenceNo: 1, distanceFromOriginKm: 0,   estimatedMinutesFromOrigin: 0,   latitude: 5.556, longitude: -0.197 },
      { id: 't2', routeId: 'route-2', name: 'Kumasi Kejetia',        sequenceNo: 2, distanceFromOriginKm: 270, estimatedMinutesFromOrigin: 270, latitude: 6.698, longitude: -1.624 },
      { id: 't3', routeId: 'route-2', name: 'Kintampo Junction',     sequenceNo: 3, distanceFromOriginKm: 400, estimatedMinutesFromOrigin: 390, latitude: 8.059, longitude: -1.724 },
      { id: 't4', routeId: 'route-2', name: 'Tamale Central Station', sequenceNo: 4, distanceFromOriginKm: 640, estimatedMinutesFromOrigin: 570, latitude: 9.403, longitude: -0.839 },
    ],
  },
  '2': {
    id: '2',
    busId: 'bus-vvip-01',
    routeId: 'route-3',
    companyId: 'company-vvip',
    driverId: 'driver-3',
    departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
    status: 'BOARDING',
    availableSeats: 8,
    baseFareGhs: 160, // VVIP premium GHS 160 Accra-Kumasi
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    layoutType: 'vvip_mercedes_33',
    isExecutive: true,
    bus: {
      id: 'bus-vvip-01',
      companyId: 'company-vvip',
      plateNumber: 'GR-0091-22',
      model: 'Mercedes-Benz Travego',
      totalSeats: 33,
      seatLayout: { rows: 11, cols: 3 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    route: {
      id: 'route-3',
      companyId: 'company-vvip',
      name: 'Accra to Kumasi Premium',
      origin: 'Accra (Lapaz Terminal)',
      destination: 'Kumasi (Airport Rd)',
      distanceKm: 270,
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    company: {
      id: 'company-vvip',
      name: 'VVIP Connections',
      contactPhone: '0302251010',
      contactEmail: 'info@vvip.com.gh',
      address: 'Lapaz Terminal, Accra',
      status: 'APPROVED',
      adminId: 'admin-3',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    stops: [
      { id: 'v1', routeId: 'route-3', name: 'Accra Lapaz Terminal',   sequenceNo: 1, distanceFromOriginKm: 0,   estimatedMinutesFromOrigin: 0,   latitude: 5.621, longitude: -0.246 },
      { id: 'v2', routeId: 'route-3', name: 'Nsawam Junction',         sequenceNo: 2, distanceFromOriginKm: 40,  estimatedMinutesFromOrigin: 45,  latitude: 5.808, longitude: -0.350 },
      { id: 'v3', routeId: 'route-3', name: 'Kumasi Airport Road Term',sequenceNo: 3, distanceFromOriginKm: 270, estimatedMinutesFromOrigin: 260, latitude: 6.723, longitude: -1.591 },
    ],
  },
  '2m-1': {
    id: '2m-1',
    busId: 'bus-2m-01',
    routeId: 'route-4',
    companyId: 'company-2m',
    driverId: 'driver-4',
    departureTime: new Date(Date.now() + 0.5 * 60 * 60 * 1000).toISOString(),
    status: 'BOARDING',
    availableSeats: 6,
    baseFareGhs: 120, // 2M Express Accra-Kumasi GHS 120
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    layoutType: '2m_hiace_14',
    isExecutive: false,
    bus: {
      id: 'bus-2m-01',
      companyId: 'company-2m',
      plateNumber: 'GT-5522-24',
      model: 'Toyota HiAce 300 Series',
      totalSeats: 14,
      seatLayout: { rows: 4, cols: 3 },
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    route: {
      id: 'route-4',
      companyId: 'company-2m',
      name: 'Accra to Kumasi Express',
      origin: 'Accra (Circle)',
      destination: 'Kumasi (Adum)',
      distanceKm: 270,
      isActive: true,
      createdAt: new Date().toISOString(),
    },
    company: {
      id: 'company-2m',
      name: '2M Express',
      contactPhone: '0244567890',
      contactEmail: 'info@2mexpress.com.gh',
      address: 'Nkrumah Circle, Accra',
      status: 'APPROVED',
      adminId: 'admin-4',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    stops: [
      { id: 'm1', routeId: 'route-4', name: 'Accra Nkrumah Circle', sequenceNo: 1, distanceFromOriginKm: 0,   estimatedMinutesFromOrigin: 0,   latitude: 5.556, longitude: -0.206 },
      { id: 'm2', routeId: 'route-4', name: 'Nsawam',               sequenceNo: 2, distanceFromOriginKm: 40,  estimatedMinutesFromOrigin: 40,  latitude: 5.808, longitude: -0.350 },
      { id: 'm3', routeId: 'route-4', name: 'Kumasi Adum',          sequenceNo: 3, distanceFromOriginKm: 270, estimatedMinutesFromOrigin: 240, latitude: 6.694, longitude: -1.619 },
    ],
  },
};

/* ── PASSENGER COUNT STEPPER ─────────────────────────────────── */
function PassengerStepper({
  count,
  onChange,
}: {
  count: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-5 sm:p-6 shadow-2xl mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-xl bg-hop-orange/10 flex items-center justify-center">
          <Users className="w-4 h-4 text-hop-orange" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-hop-ink">How many passengers?</h3>
          <p className="text-[11px] text-hop-muted">Book seats together for family &amp; group trips</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {/* Stepper control */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onChange(Math.max(1, count - 1))}
            className="w-9 h-9 rounded-xl border-2 border-hop-border/60 flex items-center justify-center hover:border-hop-orange/50 hover:text-hop-orange transition-all cursor-pointer active:scale-95 disabled:opacity-40"
            disabled={count <= 1}
          >
            <Minus className="w-4 h-4" />
          </button>
          <div className="text-center">
            <span className="text-3xl font-black text-hop-ink">{count}</span>
            <p className="text-[10px] font-bold text-hop-muted uppercase tracking-wider">
              {count === 1 ? 'Passenger' : 'Passengers'}
            </p>
          </div>
          <button
            onClick={() => onChange(Math.min(6, count + 1))}
            className="w-9 h-9 rounded-xl border-2 border-hop-border/60 flex items-center justify-center hover:border-hop-orange/50 hover:text-hop-orange transition-all cursor-pointer active:scale-95 disabled:opacity-40"
            disabled={count >= 6}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Preset quick-select */}
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => onChange(n)}
              className={[
                'w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer',
                count === n
                  ? 'bg-hop-orange text-white'
                  : 'bg-hop-bg border border-hop-border/50 text-hop-muted hover:border-hop-orange/40 hover:text-hop-orange',
              ].join(' ')}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-4 flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-2xl p-3">
          <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-blue-700 leading-relaxed">
            You&apos;re booking <strong>{count} seats</strong> in one transaction. All seats share the same boarding &amp; dropoff stops. Select adjacent seats for the best family experience.
          </p>
        </div>
      )}
    </div>
  );
}

/* ── MAIN PAGE ───────────────────────────────────────────────── */
export default function TripDetailPage() {
  const params = useParams();
  const router = useRouter();
  const tripId = params?.id as string;

  const {
    setSelectedTrip,
    toggleSeatId,
    setPassengerCount,
    setBoardingStop,
    setDropoffStop,
    setFareEstimate,
    selectedSeatIds,
    passengerCount,
    boardingStop,
    dropoffStop,
  } = useBookingStore();

  const [trip, setTrip] = useState<MockTrip | null>(null);
  const [seats, setSeats] = useState<ReturnType<typeof generateSeats>>([]);
  const [localBoarding, setLocalBoarding] = useState<string>('');
  const [localDropoff, setLocalDropoff] = useState<string>('');
  const [localPassengerCount, setLocalPassengerCount] = useState(1);

  useEffect(() => {
    const found = MOCK_TRIPS[tripId] || MOCK_TRIPS['1'];
    setTrip(found);
    setSelectedTrip(found);

    const generatedSeats = generateSeats(found.layoutType, found.id, found.busId);
    setSeats(generatedSeats);
  }, [tripId]);

  const handlePassengerCountChange = (n: number) => {
    setLocalPassengerCount(n);
    setPassengerCount(n);
  };

  const handleToggleSeat = (seatId: string) => {
    toggleSeatId(seatId);
  };

  const handleCheckout = () => {
    if (selectedSeatIds.length < localPassengerCount) {
      toast.error(`Please select ${localPassengerCount - selectedSeatIds.length} more seat${localPassengerCount - selectedSeatIds.length > 1 ? 's' : ''}.`);
      return;
    }
    if (!localBoarding || !localDropoff) {
      toast.error('Please select boarding and dropoff stops.');
      return;
    }

    const bStop = trip?.stops.find((s) => s.id === localBoarding);
    const dStop = trip?.stops.find((s) => s.id === localDropoff);

    if (!bStop || !dStop) return;

    if (bStop.sequenceNo >= dStop.sequenceNo) {
      toast.error('Dropoff stop must be after boarding stop.');
      return;
    }

    setBoardingStop(bStop);
    setDropoffStop(dStop);

    // Calculate fare per seat based on distance proportion
    const totalRouteDist = trip ? (trip.route?.distanceKm ?? 270) : 270;
    const distance = dStop.distanceFromOriginKm - bStop.distanceFromOriginKm;
    const ratio = distance / totalRouteDist;
    const perSeatFare = Math.max(30, (trip?.baseFareGhs ?? 120) * ratio);
    const platformFee = 5.0;

    setFareEstimate({
      distanceKm: distance,
      baseFare: perSeatFare,
      discount: 0,
      fare: perSeatFare,
      platformFee: platformFee * localPassengerCount,
      total: (perSeatFare + platformFee) * localPassengerCount,
    });

    toast.loading('Locking seats...', { duration: 900 });
    setTimeout(() => router.push('/checkout'), 1000);
  };

  if (!trip) return null;

  const cfg = BUS_CONFIGS[trip.layoutType];
  const stops = trip.stops;
  const allSeatsChosen = selectedSeatIds.length === localPassengerCount;

  return (
    <div
      className="min-h-screen text-white selection:bg-hop-orange selection:text-white pb-20"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
    >
      <div className="relative z-10 pt-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors cursor-pointer mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to results
        </button>

        {/* Trip Overview Header */}
        <div className="bg-white/85 backdrop-blur-3xl border border-white/50 rounded-[24px] p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <Badge variant="live" size="sm" dot>
                {trip.status === 'BOARDING' ? 'BOARDING NOW' : trip.status}
              </Badge>
              <span className="text-xs font-bold text-hop-muted uppercase tracking-wider">
                {trip.company?.name}
              </span>
              {trip.isExecutive && (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-wider">
                  Executive Coach
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-hop-ink flex items-center gap-2">
              {trip.route?.origin}
              <span className="text-hop-orange text-lg">→</span>
              {trip.route?.destination}
            </h1>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-hop-muted pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {new Date(trip.departureTime).toLocaleDateString('en-GH', { weekday: 'short', day: 'numeric', month: 'short' })}
              </span>
              <span className="flex items-center gap-1.5">
                <Timer className="w-4 h-4" />
                Departs {formatTime(trip.departureTime)}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                {trip.availableSeats} seats available
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-hop-bg border border-hop-border/30 rounded-2xl p-4">
            <div className="w-10 h-10 rounded-xl bg-hop-orange/10 flex items-center justify-center text-hop-orange">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <p className="text-[10px] font-black text-hop-muted uppercase tracking-wider">SEAT LOCK</p>
              <p className="text-xs font-bold text-hop-ink">10 Min Guarantee</p>
            </div>
          </div>
        </div>

        {/* Step 1: Passenger count */}
        <PassengerStepper count={localPassengerCount} onChange={handlePassengerCountChange} />

        {/* Step 2+3: Seat Map + Config */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Seat Map */}
          <div className="lg:col-span-7">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 drop-shadow-md">
              <span className="w-1.5 h-6 rounded-full bg-hop-orange" />
              Select {localPassengerCount === 1 ? 'Your Seat' : `${localPassengerCount} Seats`}
              <span className="text-xs font-normal text-white/60 ml-1">
                — {cfg.model} · {cfg.totalSeats} seats total
              </span>
            </h3>
            <SeatMap
              seats={seats}
              selectedSeatIds={selectedSeatIds}
              onToggleSeat={handleToggleSeat}
              passengerCount={localPassengerCount}
              layoutType={trip.layoutType}
            />
          </div>

          {/* Options Panel */}
          <div className="lg:col-span-5 bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-6 sm:p-8 space-y-6 shadow-2xl sticky top-24">
            <h3 className="text-lg font-bold text-hop-ink">Configure Journey</h3>

            {/* Boarding stop */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-hop-muted uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-hop-orange" /> Boarding Station
              </label>
              <select
                value={localBoarding}
                onChange={(e) => setLocalBoarding(e.target.value)}
                className="w-full bg-hop-bg border border-hop-border/50 rounded-2xl px-4 py-3.5 text-xs text-hop-ink focus:outline-none focus:ring-2 focus:ring-hop-orange/20 cursor-pointer font-medium"
              >
                <option value="">Select Boarding Point</option>
                {stops.slice(0, -1).map((stop) => (
                  <option key={stop.id} value={stop.id}>
                    {stop.name} {stop.distanceFromOriginKm > 0 ? `(KM ${stop.distanceFromOriginKm})` : '(Origin)'}
                  </option>
                ))}
              </select>
            </div>

            {/* Dropoff stop */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-hop-muted uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-hop-green" /> Dropoff Station
              </label>
              <select
                value={localDropoff}
                onChange={(e) => setLocalDropoff(e.target.value)}
                className="w-full bg-hop-bg border border-hop-border/50 rounded-2xl px-4 py-3.5 text-xs text-hop-ink focus:outline-none focus:ring-2 focus:ring-hop-orange/20 cursor-pointer font-medium"
              >
                <option value="">Select Dropoff Point</option>
                {stops.slice(1).map((stop) => (
                  <option key={stop.id} value={stop.id}>
                    {stop.name} {stop.distanceFromOriginKm < (trip.route?.distanceKm ?? 0) ? `(KM ${stop.distanceFromOriginKm})` : '(Terminal)'}
                  </option>
                ))}
              </select>
            </div>

            {/* Join in-transit note */}
            <div className="bg-hop-orange-light/40 border border-hop-border/40 rounded-2xl p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-hop-orange flex-shrink-0 mt-0.5" />
              <p className="text-[11px] text-hop-muted leading-relaxed">
                <strong className="text-hop-ink">Join In-Transit</strong> is active — fares are calculated by distance. You only pay for the segment you ride.
              </p>
            </div>

            {/* Price preview */}
            <div className="border-t border-hop-border/30 pt-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-hop-muted">
                <span>Base fare (full route)</span>
                <span className="font-bold text-hop-ink">{formatGHS(trip.baseFareGhs)}</span>
              </div>
              {localPassengerCount > 1 && (
                <div className="flex items-center justify-between text-xs text-hop-muted">
                  <span>× {localPassengerCount} passengers</span>
                  <span className="font-bold text-hop-orange">× {localPassengerCount}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-hop-muted uppercase tracking-wider block">
                    {localPassengerCount > 1 ? 'Est. Total (all seats)' : 'Route Price'}
                  </span>
                  <p className="text-2xl font-black text-hop-orange">
                    {formatGHS(trip.baseFareGhs * localPassengerCount)}
                  </p>
                  {localPassengerCount > 1 && (
                    <p className="text-[10px] text-hop-muted">{formatGHS(trip.baseFareGhs)} / person</p>
                  )}
                </div>
                <Button
                  disabled={!allSeatsChosen}
                  onClick={handleCheckout}
                  size="lg"
                  className="px-7 font-bold text-sm rounded-2xl shadow-lg"
                >
                  {allSeatsChosen ? 'Lock Seats →' : `Select ${localPassengerCount - selectedSeatIds.length} More`}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
