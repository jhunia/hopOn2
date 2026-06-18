"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import MapView from '@/components/shared/MapView';
import LiveBadge from '@/components/shared/LiveBadge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import axios from '@/lib/api';
import { io, Socket } from 'socket.io-client';
import {
  Compass,
  ArrowLeft,
  Navigation,
  Clock,
  MapPin,
  CheckCircle2,
  Map,
  Activity
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatTime } from '@/lib/utils';

interface TripLocation {
  latitude: number;
  longitude: number;
  speed?: number;
  heading?: number;
  recordedAt: string;
}

interface StopInfo {
  id: string;
  routeId: string;
  name: string;
  latitude: number;
  longitude: number;
  sequenceNo: number;
  distanceFromOriginKm: number;
  estimatedMinutesFromOrigin: number;
}

// Fallback stops if API fetch fails or for offline/local demonstration
const defaultStops: StopInfo[] = [
  { id: 'stop-1', routeId: 'route-1', name: 'Accra Circle VIP Terminal', latitude: 5.5601, longitude: -0.2078, sequenceNo: 1, distanceFromOriginKm: 0, estimatedMinutesFromOrigin: 0 },
  { id: 'stop-2', routeId: 'route-1', name: 'Nsawam Junction Stop', latitude: 5.8080, longitude: -0.3502, sequenceNo: 2, distanceFromOriginKm: 40, estimatedMinutesFromOrigin: 45 },
  { id: 'stop-3', routeId: 'route-1', name: 'Suhum Highway Stop', latitude: 6.0405, longitude: -0.4522, sequenceNo: 3, distanceFromOriginKm: 75, estimatedMinutesFromOrigin: 90 },
  { id: 'stop-4', routeId: 'route-1', name: 'Nkawkaw Bypass Stop', latitude: 6.5510, longitude: -0.7667, sequenceNo: 4, distanceFromOriginKm: 160, estimatedMinutesFromOrigin: 180 },
  { id: 'stop-5', routeId: 'route-1', name: 'Kumasi Kejetia Terminal', latitude: 6.6953, longitude: -1.6244, sequenceNo: 5, distanceFromOriginKm: 250, estimatedMinutesFromOrigin: 270 },
];

export default function TrackBusPage() {
  const { tripId } = useParams<{ tripId: string }>();
  const router = useRouter();
  const { user, isLoading } = useAuthStore();
  
  const [socket, setSocket] = useState<Socket | null>(null);
  const [socketConnected, setSocketConnected] = useState(false);
  const [stops, setStops] = useState<StopInfo[]>(defaultStops);
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [etaInfo, setEtaInfo] = useState<any>(null);
  
  const [location, setLocation] = useState<TripLocation | null>({
    latitude: defaultStops[0].latitude,
    longitude: defaultStops[0].longitude,
    speed: 0,
    heading: 0,
    recordedAt: new Date().toISOString(),
  });

  // Fetch initial trip data for stops and route
  useEffect(() => {
    if (!tripId) return;
    const fetchTrip = async () => {
      try {
        const { data } = await axios.get(`/trips/${tripId}`);
        const tripData = data.data || data;
        if (tripData?.route?.stops && tripData.route.stops.length > 0) {
          const routeStops = tripData.route.stops.map((s: any) => ({
            id: s.id,
            routeId: s.routeId,
            name: s.name,
            latitude: s.latitude,
            longitude: s.longitude,
            sequenceNo: s.sequenceNo,
            distanceFromOriginKm: s.distanceFromOriginKm,
            estimatedMinutesFromOrigin: s.estimatedMinutesFromOrigin,
          })).sort((a: any, b: any) => a.sequenceNo - b.sequenceNo);
          setStops(routeStops);
          
          // Seed initial position at first stop
          setLocation({
            latitude: routeStops[0].latitude,
            longitude: routeStops[0].longitude,
            speed: 0,
            heading: 0,
            recordedAt: new Date().toISOString(),
          });
        }
      } catch (e) {
        console.warn('Failed to load trip stops from server. Using high-fidelity fallbacks.', e);
      }
    };
    fetchTrip();
  }, [tripId]);

  // Setup socket connection
  useEffect(() => {
    if (!tripId) return;
    const token = localStorage.getItem('accessToken');
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';
    
    const s = io(socketUrl, {
      auth: {
        token: token ? `Bearer ${token}` : undefined,
      },
      transports: ['websocket'],
    });

    s.on('connect', () => {
      setSocketConnected(true);
      s.emit('join-trip', { tripId });
    });

    s.on('disconnect', () => {
      setSocketConnected(false);
    });

    s.on('trip:location', (payload: TripLocation) => {
      setLocation(payload);
    });

    s.on('trip:stop-arrived', (payload: { stopId: string; stopName: string }) => {
      toast.success(`Bus arrived at: ${payload.stopName}`, { icon: '🚌' });
      // Find and update current stop index
      const idx = stops.findIndex(st => st.id === payload.stopId);
      if (idx !== -1) {
        setCurrentStopIndex(idx);
      }
    });

    s.on('trip:eta', (payload) => {
      setEtaInfo(payload);
    });

    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, [tripId, stops]);

  if (isLoading) {
    return (
      <div
        className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-white"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
      >
        <div className="w-8 h-8 rounded-full border-4 border-hop-orange border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!user) {
    router.push('/auth/login');
    return null;
  }

  return (
    <div
      className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 text-white selection:bg-hop-orange selection:text-white"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Navigation & Live Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/')}
              className="p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/20 cursor-pointer text-white transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
                Live Bus Tracker
                <LiveBadge />
              </h1>
              <p className="text-xs text-white/60">Real-time GPS bus location &amp; transit timeline</p>
            </div>
          </div>

          {/* Web Socket Connection Status */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2.5">
            <span className={`w-2 h-2 rounded-full ${socketConnected ? 'bg-hop-green animate-pulse' : 'bg-red-500'}`} />
            <span className="text-[10px] font-black text-white/70 uppercase tracking-wider">
              {socketConnected ? 'Real-time Feed Connected' : 'Feed Offline (Retrying...)'}
            </span>
          </div>
        </div>

        {/* Main Two-Column View */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Live Map & Telemetry HUD */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Map Container */}
            <div className="bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 overflow-hidden shadow-2xl p-2">
              {location ? (
                <MapView
                  tripId={tripId as string}
                  busLocation={location}
                  stops={stops}
                />
              ) : (
                <div className="flex items-center justify-center h-[450px] bg-neutral-50 text-hop-muted font-semibold">
                  <div className="text-center space-y-2">
                    <div className="w-8 h-8 rounded-full border-4 border-hop-orange border-t-transparent animate-spin mx-auto" />
                    <p className="text-xs">Initializing tracking telemetry...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Telemetry Stats HUD */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card padding="sm" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl flex flex-col justify-between">
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Latitude</span>
                <p className="text-sm font-bold text-hop-ink mt-2 font-mono">{location?.latitude.toFixed(5) || '—'}</p>
              </Card>
              
              <Card padding="sm" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl flex flex-col justify-between">
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Longitude</span>
                <p className="text-sm font-bold text-hop-ink mt-2 font-mono">{location?.longitude.toFixed(5) || '—'}</p>
              </Card>
              
              <Card padding="sm" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl flex flex-col justify-between">
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Speed</span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-lg font-black text-hop-orange font-mono">{location?.speed || 0}</span>
                  <span className="text-[9px] font-bold text-hop-muted uppercase">km/h</span>
                </div>
              </Card>
              
              <Card padding="sm" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl flex flex-col justify-between">
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Heading</span>
                <div className="flex items-center gap-1.5 mt-2">
                  <Navigation
                    className="w-4 h-4 text-hop-green"
                    style={{ transform: `rotate(${location?.heading || 0}deg)` }}
                  />
                  <span className="text-sm font-bold text-hop-ink font-mono">{location?.heading || 0}°</span>
                </div>
              </Card>
            </div>

          </div>

          {/* Right Column: Route Progression Stops & ETA Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Sequential Route Stops List */}
            <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-2xl">
              <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider border-b border-neutral-100 pb-3 flex items-center gap-2">
                <Map className="w-4 h-4 text-hop-orange" />
                Trip Schedule Progression
              </h3>
              
              <div className="mt-6 relative pl-6 border-l-2 border-dashed border-neutral-200 space-y-6 ml-2">
                {stops.map((stop, index) => {
                  const isVisited = index <= currentStopIndex;
                  const isCurrent = index === currentStopIndex;
                  
                  // Compute dynamic ETA minutes remaining based on current location/progress
                  let etaDisplay = '';
                  if (!isVisited) {
                    const currentOffset = stops[currentStopIndex]?.estimatedMinutesFromOrigin || 0;
                    const stopOffset = stop.estimatedMinutesFromOrigin || 0;
                    const minsRemaining = stopOffset - currentOffset;
                    
                    // Override with socket ETA if present
                    const socketEta = etaInfo?.stops?.find((s: any) => s.stopId === stop.id);
                    if (socketEta) {
                      etaDisplay = `${socketEta.etaMinutes} min away`;
                    } else {
                      etaDisplay = `${minsRemaining > 0 ? minsRemaining : 15} min away`;
                    }
                  }

                  return (
                    <div key={stop.id} className="relative">
                      {/* Timeline Node Icon */}
                      <div
                        className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full flex items-center justify-center border-2 transition-all ${
                          isCurrent
                            ? 'bg-hop-orange border-white shadow-md ring-2 ring-hop-orange/20 scale-110'
                            : isVisited
                            ? 'bg-hop-green border-white shadow-sm'
                            : 'bg-neutral-200 border-white'
                        }`}
                      >
                        {isVisited && !isCurrent && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                      </div>

                      <div className="flex items-start justify-between gap-2 pl-1">
                        <div>
                          <h4 className={`text-xs font-bold transition-colors ${isCurrent ? 'text-hop-orange text-sm' : 'text-hop-ink'}`}>
                            {stop.name}
                          </h4>
                          <p className="text-[10px] text-hop-muted mt-0.5">
                            Stop #{stop.sequenceNo} • KM {stop.distanceFromOriginKm}
                          </p>
                        </div>
                        
                        {isCurrent ? (
                          <Badge variant="live" size="sm" dot>Active Here</Badge>
                        ) : isVisited ? (
                          <Badge variant="success" size="sm">Passed</Badge>
                        ) : (
                          <span className="text-[10px] font-bold text-neutral-400 bg-neutral-100/60 border border-neutral-200/30 px-2 py-1 rounded-lg">
                            {etaDisplay}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Back Button */}
            <Button
              onClick={() => router.push('/')}
              variant="outline"
              className="w-full justify-center text-xs h-12 rounded-2xl border-white/20 text-white hover:bg-white/10"
            >
              Return to Passenger Dashboard
            </Button>
          </div>

        </div>

      </div>
    </div>
  );
}
