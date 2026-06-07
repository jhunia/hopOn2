'use client';

import React, { useEffect, useState, useRef } from 'react';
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
  Activity,
  Play,
  Square,
  MapPin,
  CheckCircle2,
  Users,
  Navigation,
  RefreshCw,
  Phone,
  UserCheck,
  AlertTriangle,
  Map,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate, formatTime, formatGHS } from '@/lib/utils';
import type { Booking, RouteStop } from '@/types';

// Fallback stops if API fetch fails or for default display
const defaultStops: RouteStop[] = [
  { id: 'stop-1', routeId: 'route-1', name: 'Accra Circle VIP Terminal', latitude: 5.5601, longitude: -0.2078, sequenceNo: 1, distanceFromOriginKm: 0, estimatedMinutesFromOrigin: 0 },
  { id: 'stop-2', routeId: 'route-1', name: 'Nsawam Junction Stop', latitude: 5.8080, longitude: -0.3502, sequenceNo: 2, distanceFromOriginKm: 40, estimatedMinutesFromOrigin: 45 },
  { id: 'stop-3', routeId: 'route-1', name: 'Suhum Highway Stop', latitude: 6.0405, longitude: -0.4522, sequenceNo: 3, distanceFromOriginKm: 75, estimatedMinutesFromOrigin: 90 },
  { id: 'stop-4', routeId: 'route-1', name: 'Nkawkaw Bypass Stop', latitude: 6.5510, longitude: -0.7667, sequenceNo: 4, distanceFromOriginKm: 160, estimatedMinutesFromOrigin: 180 },
  { id: 'stop-5', routeId: 'route-1', name: 'Kumasi Kejetia Terminal', latitude: 6.6953, longitude: -1.6244, sequenceNo: 5, distanceFromOriginKm: 250, estimatedMinutesFromOrigin: 270 },
];

const mockPassengers: Booking[] = [
  {
    id: 'bk-sim-1',
    userId: 'u-1',
    tripId: '1',
    seatId: 's-1',
    boardingStopId: 'stop-1',
    dropoffStopId: 'stop-5',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    fareGhs: 80,
    platformFeeGhs: 5,
    qrCode: 'qr-sim-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: { id: 'u-1', name: 'Kofi Owusu', phone: '0244111222', role: 'PASSENGER', isVerified: true, isSuspended: false, createdAt: '', updatedAt: '' },
    seat: { id: 's-1', busId: 'bus-1', seatNumber: 'Seat 05A', isWindow: true, createdAt: '' },
    boardingStop: defaultStops[0],
    dropoffStop: defaultStops[4],
  },
  {
    id: 'bk-sim-2',
    userId: 'u-2',
    tripId: '1',
    seatId: 's-2',
    boardingStopId: 'stop-1',
    dropoffStopId: 'stop-3',
    status: 'BOARDED',
    paymentStatus: 'PAID',
    fareGhs: 45,
    platformFeeGhs: 5,
    qrCode: 'qr-sim-2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: { id: 'u-2', name: 'Faustina Mensah', phone: '0555333444', role: 'PASSENGER', isVerified: true, isSuspended: false, createdAt: '', updatedAt: '' },
    seat: { id: 's-2', busId: 'bus-1', seatNumber: 'Seat 12C', isWindow: false, createdAt: '' },
    boardingStop: defaultStops[0],
    dropoffStop: defaultStops[2],
  },
  {
    id: 'bk-sim-3',
    userId: 'u-3',
    tripId: '1',
    seatId: 's-3',
    boardingStopId: 'stop-3',
    dropoffStopId: 'stop-5',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    fareGhs: 45,
    platformFeeGhs: 5,
    qrCode: 'qr-sim-3',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: { id: 'u-3', name: 'Ebenezer Lartey', phone: '0200555666', role: 'PASSENGER', isVerified: true, isSuspended: false, createdAt: '', updatedAt: '' },
    seat: { id: 's-3', busId: 'bus-1', seatNumber: 'Seat 18F', isWindow: true, createdAt: '' },
    boardingStop: defaultStops[2],
    dropoffStop: defaultStops[4],
  },
];

export default function OperatorTrackingPage() {
  const { tripId } = useParams<{ tripId: string }>();
  const router = useRouter();
  const { user, isLoading } = useAuthStore();

  const [socket, setSocket] = useState<Socket | null>(null);
  const [socketConnected, setSocketConnected] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number; speed?: number; heading?: number; recordedAt: string }>({
    latitude: 5.5601,
    longitude: -0.2078,
    speed: 0,
    heading: 0,
    recordedAt: new Date().toISOString(),
  });

  const [stops, setStops] = useState<any[]>(defaultStops);
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [passengers, setPassengers] = useState<Booking[]>(mockPassengers);
  
  // Simulator states
  const [simActive, setSimActive] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const simInterval = useRef<NodeJS.Timeout | null>(null);

  // Fetch initial trip stops and passengers
  useEffect(() => {
    if (!tripId) return;

    const fetchTripData = async () => {
      try {
        const { data } = await axios.get(`/trips/${tripId}`);
        if (data.route?.stops && data.route.stops.length > 0) {
          const formattedStops = data.route.stops.map((s: any) => ({
            id: s.id,
            name: s.name,
            latitude: s.latitude,
            longitude: s.longitude,
            sequenceNo: s.sequenceNo,
            distanceFromOriginKm: s.distanceFromOriginKm,
            estimatedMinutesFromOrigin: s.estimatedMinutesFromOrigin,
          })).sort((a: any, b: any) => a.sequenceNo - b.sequenceNo);
          setStops(formattedStops);
          
          // Seed initial position at first stop
          setLocation({
            latitude: formattedStops[0].latitude,
            longitude: formattedStops[0].longitude,
            speed: 0,
            heading: 0,
            recordedAt: new Date().toISOString(),
          });
        }
      } catch (e) {
        console.warn('Failed to load trip stops from server, using high-fidelity defaults.', e);
      }

      try {
        // Fetch passengers booked for this trip
        const { data } = await axios.get(`/admin/bookings?tripId=${tripId}`);
        if (data && data.length > 0) {
          setPassengers(data);
        }
      } catch (e) {
        // use fallback mock passengers
      }
    };

    fetchTripData();
  }, [tripId]);

  // Setup Socket Connection
  useEffect(() => {
    if (!tripId) return;
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';
    
    const s = io(socketUrl, {
      auth: {
        token: `Bearer ${localStorage.getItem('accessToken')}`,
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

    s.on('trip:location', (payload: any) => {
      setLocation(payload);
    });

    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, [tripId]);

  // Telemetry simulator implementation
  const triggerGpsPing = (lat: number, lng: number, spd: number, hdg: number) => {
    const updatedLocation = {
      latitude: lat,
      longitude: lng,
      speed: spd,
      heading: hdg,
      recordedAt: new Date().toISOString(),
    };

    // Update local state first
    setLocation(updatedLocation);

    // Emit live coordinate to other listeners via SocketIO
    if (socket && socketConnected) {
      socket.emit('driver:location', {
        tripId,
        ...updatedLocation,
      });
    }

    // Call REST endpoint if active
    axios.post('/tracking/location', {
      tripId,
      latitude: lat,
      longitude: lng,
      speed: spd,
      heading: hdg,
    }).catch(() => {
      // Ignore network errors in fallback preview
    });
  };

  const triggerStopArrival = (stopId: string, stopName: string) => {
    // Notify locally & server
    toast.success(`Bus arrived at stop: ${stopName}`);

    if (socket && socketConnected) {
      socket.emit('driver:stop-arrival', { tripId, stopId });
    }

    axios.post('/tracking/stop-arrival', {
      tripId,
      stopId,
    }).catch(() => {
      // Ignore network errors in fallback preview
    });
  };

  // Automated drive simulation loop
  useEffect(() => {
    if (simActive) {
      let stepCount = simStep;
      
      simInterval.current = setInterval(() => {
        // Calculate intermediate coordinates between current stop and next stop
        const currentStop = stops[currentStopIndex];
        const nextStopIndex = (currentStopIndex + 1) % stops.length;
        const nextStop = stops[nextStopIndex];

        // Linear interpolation helper
        const ratio = (stepCount % 5) / 5; // 5 steps between each stop
        const lat = currentStop.latitude + (nextStop.latitude - currentStop.latitude) * ratio;
        const lng = currentStop.longitude + (nextStop.longitude - currentStop.longitude) * ratio;
        
        // Calculate heading
        const dLon = (nextStop.longitude - currentStop.longitude) * Math.PI / 180;
        const lat1 = currentStop.latitude * Math.PI / 180;
        const lat2 = nextStop.latitude * Math.PI / 180;
        const y = Math.sin(dLon) * Math.cos(lat2);
        const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
        const bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;

        const speed = 65 + Math.floor(Math.random() * 15); // Random speed between 65 - 80 km/h

        triggerGpsPing(lat, lng, speed, bearing);

        if (stepCount % 5 === 4) {
          // Reached the next stop
          triggerStopArrival(nextStop.id, nextStop.name);
          setCurrentStopIndex(nextStopIndex);
          
          if (nextStopIndex === stops.length - 1) {
            // Reached final stop, stop simulator
            setSimActive(false);
            toast.success("Destination reached! Trip finished.");
          }
        }

        stepCount++;
        setSimStep(stepCount);
      }, 3000); // Trigger ping every 3 seconds
    } else {
      if (simInterval.current) {
        clearInterval(simInterval.current);
      }
    }

    return () => {
      if (simInterval.current) clearInterval(simInterval.current);
    };
  }, [simActive, currentStopIndex, stops]);

  const toggleSimulation = () => {
    if (!simActive) {
      setSimActive(true);
      toast.success('Auto-Drive Telemetry Simulation Started.');
    } else {
      setSimActive(false);
      toast('Simulation Paused.', { icon: '⏸️' });
    }
  };

  const handleManualPing = (stopIndex: number) => {
    const targetStop = stops[stopIndex];
    triggerGpsPing(targetStop.latitude, targetStop.longitude, 0, 0);
    triggerStopArrival(targetStop.id, targetStop.name);
    setCurrentStopIndex(stopIndex);
  };

  // Passengers Actions
  const updatePassengerState = (bookingId: string, newStatus: 'BOARDED' | 'COMPLETED' | 'CONFIRMED') => {
    setPassengers((prev) =>
      prev.map((p) => {
        if (p.id === bookingId) {
          const updated = { ...p, status: newStatus };
          
          // Emit socket update for instant seat freeing
          if (socket && socketConnected) {
            socket.emit('trip:seat-updated', {
              tripId,
              seatId: p.seatId,
              status: newStatus === 'COMPLETED' ? 'AVAILABLE' : 'BOOKED',
            });
          }
          return updated;
        }
        return p;
      })
    );

    if (newStatus === 'BOARDED') {
      toast.success('Passenger checked in / boarded successfully!');
    } else if (newStatus === 'COMPLETED') {
      toast.success('Passenger alighted! Seat inventory released on Join In-Transit waitlist.');
    }
  };

  if (isLoading) return <div className="flex items-center justify-center h-screen font-bold text-hop-muted">Verifying Credentials...</div>;
  if (!user) {
    router.push('/auth/company');
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Back Link & Live Info Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 bg-white rounded-xl border border-neutral-200/80 hover:bg-neutral-50 cursor-pointer text-hop-ink transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-hop-ink tracking-tight flex items-center gap-2">
              Operator Fleet tracking
              <LiveBadge />
            </h1>
            <p className="text-xs text-hop-muted">Live corridor monitoring console & telemetry simulator</p>
          </div>
        </div>

        {/* Web Socket connection status */}
        <div className="flex items-center gap-3 bg-white border border-neutral-200/80 rounded-2xl px-4 py-2.5">
          <span className={`w-2 h-2 rounded-full ${socketConnected ? 'bg-hop-green animate-pulse' : 'bg-red-500'}`} />
          <span className="text-[10px] font-black text-hop-muted uppercase tracking-wider">
            {socketConnected ? 'Telemetry Feed Connected' : 'Feed Disconnected'}
          </span>
          <button
            onClick={() => {
              if (socket) {
                socket.disconnect();
                socket.connect();
              }
            }}
            className="p-1 hover:bg-neutral-100 rounded-lg cursor-pointer transition-colors"
            title="Reconnect socket"
          >
            <RefreshCw className="w-3.5 h-3.5 text-hop-muted" />
          </button>
        </div>
      </div>

      {/* Main Two-Column View */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column - Live Map & Telemetry HUD */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Live Map wrapper */}
          <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-sm p-2">
            <MapView
              tripId={tripId}
              stops={stops}
              busLocation={location}
            />
          </div>

          {/* Telemetry Stats HUD */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card padding="sm" className="border border-neutral-200/60 flex flex-col justify-between">
              <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Latitude</span>
              <p className="text-sm font-bold text-hop-ink mt-2 font-mono">{location.latitude.toFixed(5)}</p>
            </Card>
            
            <Card padding="sm" className="border border-neutral-200/60 flex flex-col justify-between">
              <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Longitude</span>
              <p className="text-sm font-bold text-hop-ink mt-2 font-mono">{location.longitude.toFixed(5)}</p>
            </Card>
            
            <Card padding="sm" className="border border-neutral-200/60 flex flex-col justify-between">
              <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Simulated Speed</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-lg font-black text-hop-orange font-mono">{location.speed || 0}</span>
                <span className="text-[9px] font-bold text-hop-muted uppercase">km/h</span>
              </div>
            </Card>
            
            <Card padding="sm" className="border border-neutral-200/60 flex flex-col justify-between">
              <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Compass Heading</span>
              <div className="flex items-center gap-1.5 mt-2">
                <Navigation
                  className="w-4 h-4 text-hop-green"
                  style={{ transform: `rotate(${location.heading || 0}deg)` }}
                />
                <span className="text-sm font-bold text-hop-ink font-mono">{location.heading || 0}°</span>
              </div>
            </Card>
          </div>

        </div>

        {/* Right Column - Stop Progression & Driver Telemetry Simulator */}
        <div className="lg:col-span-5 space-y-6">

          {/* Sequential Route Stops List */}
          <Card padding="md" className="border border-neutral-200/80">
            <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider border-b border-neutral-100 pb-3 flex items-center gap-2">
              <Map className="w-4 h-4 text-hop-orange" />
              Route Progression Stops
            </h3>
            
            <div className="mt-4 relative pl-6 border-l-2 border-dashed border-neutral-200 space-y-6 ml-2">
              {stops.map((stop, index) => {
                const isVisited = index <= currentStopIndex;
                const isCurrent = index === currentStopIndex;
                
                return (
                  <div key={stop.id} className="relative">
                    {/* Circle Node */}
                    <div
                      className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full flex items-center justify-center border-2 ${
                        isCurrent
                          ? 'bg-hop-orange border-white shadow-md ring-2 ring-hop-orange/20'
                          : isVisited
                          ? 'bg-hop-green border-white shadow-sm'
                          : 'bg-neutral-200 border-white'
                      }`}
                    >
                      {isVisited && !isCurrent && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className={`text-xs font-bold ${isCurrent ? 'text-hop-orange' : 'text-hop-ink'}`}>
                          {stop.name}
                        </h4>
                        <p className="text-[10px] text-hop-muted mt-0.5">
                          Stop Sequence #{stop.sequenceNo} • KM {stop.distanceFromOriginKm}
                        </p>
                      </div>
                      
                      {isCurrent ? (
                        <Badge variant="live" size="sm">ACTIVE HERE</Badge>
                      ) : isVisited ? (
                        <Badge variant="success" size="sm">PASSED</Badge>
                      ) : (
                        <span className="text-[10px] font-bold text-neutral-400">
                          {stop.estimatedMinutesFromOrigin - (stops[currentStopIndex]?.estimatedMinutesFromOrigin || 0)} min away
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Operator Telemetry Simulator Console */}
          <Card padding="md" className="border border-neutral-200/80 bg-hop-orange-light/20 border-hop-orange/10">
            <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider border-b border-hop-orange/10 pb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-hop-orange animate-pulse" />
              Developer Telemetry Simulator
            </h3>
            
            <p className="text-xs text-hop-muted mt-3 leading-relaxed">
              Use the simulator to mock the driver's mobile GPS feed. Updates will be transmitted via WebSockets to any active passenger tracking screen.
            </p>

            <div className="mt-5 space-y-4">
              {/* Trigger Auto Sim button */}
              <Button
                variant={simActive ? 'outline' : 'primary'}
                onClick={toggleSimulation}
                className="w-full justify-center text-xs h-11"
                icon={simActive ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              >
                {simActive ? 'Pause Drive Telemetry' : 'Start Auto-Drive Telemetry'}
              </Button>

              {/* Manual stops jump buttons */}
              <div className="space-y-2">
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">
                  Force manual GPS Jump to Stop
                </span>
                
                <div className="grid grid-cols-2 gap-2">
                  {stops.map((stop, i) => (
                    <button
                      key={stop.id}
                      onClick={() => handleManualPing(i)}
                      className={`px-3 py-2 text-[10px] font-bold border rounded-lg text-left truncate transition-all cursor-pointer ${
                        currentStopIndex === i
                          ? 'bg-hop-dark text-white border-hop-dark'
                          : 'bg-white border-neutral-200 text-hop-ink hover:bg-neutral-50'
                      }`}
                    >
                      {i + 1}. {stop.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

        </div>

      </div>

      {/* Passenger Boarding Ledger */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider flex items-center gap-2">
            <Users className="w-4 h-4 text-hop-orange" />
            Passenger Boarding & Seat Ledger
          </h3>
          <Badge variant="neutral" size="sm">{passengers.length} Booked Travelers</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Passenger Info</th>
                <th className="px-6 py-4">Seat</th>
                <th className="px-6 py-4">Boarding Stop</th>
                <th className="px-6 py-4">Dropoff Stop</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Boarding Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {passengers.map((p) => (
                <tr key={p.id} className="hover:bg-neutral-50/50">
                  <td className="px-6 py-4">
                    <div className="text-hop-ink font-bold">{p.user?.name}</div>
                    <div className="text-[10px] font-bold text-hop-muted mt-0.5 flex items-center gap-1.5 font-mono">
                      <Phone className="w-3.5 h-3.5 text-neutral-400" /> {p.user?.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono font-bold text-hop-ink">
                    {p.seat?.seatNumber}
                  </td>
                  <td className="px-6 py-4 text-hop-ink">
                    {p.boardingStop?.name}
                  </td>
                  <td className="px-6 py-4 text-hop-ink">
                    {p.dropoffStop?.name}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        p.status === 'CONFIRMED'
                          ? 'success'
                          : p.status === 'BOARDED'
                          ? 'info'
                          : p.status === 'COMPLETED'
                          ? 'neutral'
                          : 'error'
                      }
                      size="sm"
                      dot={p.status === 'CONFIRMED' || p.status === 'BOARDED'}
                    >
                      {p.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      {p.status === 'CONFIRMED' && (
                        <button
                          onClick={() => updatePassengerState(p.id, 'BOARDED')}
                          className="px-2.5 py-1.5 text-[10px] font-black text-white bg-hop-orange hover:bg-hop-orange-mid rounded-md transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <UserCheck className="w-3 h-3" /> Mark Boarded
                        </button>
                      )}

                      {p.status === 'BOARDED' && (
                        <button
                          onClick={() => updatePassengerState(p.id, 'COMPLETED')}
                          className="px-2.5 py-1.5 text-[10px] font-black text-white bg-hop-green hover:bg-hop-green-mid rounded-md transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Alight Passenger
                        </button>
                      )}

                      {p.status === 'COMPLETED' && (
                        <span className="text-[10px] font-bold text-hop-green bg-hop-green-light px-2 py-1 rounded">
                          Seat Released
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
