'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import {
  Compass,
  Search,
  Building2,
  Calendar,
  Clock,
  Bus,
  User,
  Star,
  MapPin,
  XCircle,
  Eye,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate, formatTime, formatGHS } from '@/lib/utils';
import type { Trip, TripStatus } from '@/types';

// Mock list of trips from multiple companies
const initialTrips: Trip[] = [
  {
    id: 'tr-1',
    busId: 'bus-1',
    routeId: 'route-1',
    companyId: 'co-1',
    driverId: 'drv-1',
    departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
    status: 'BOARDING',
    availableSeats: 20,
    baseFareGhs: 80,
    createdAt: '',
    updatedAt: '',
    company: {
      id: 'co-1',
      name: 'VIP Jeoun Transport',
      contactPhone: '0244111222',
      contactEmail: 'ops@vipjeoun.gh.com',
      address: 'Circle VIP Terminal, Accra',
      status: 'APPROVED',
      adminId: 'usr-admin-1',
      createdAt: '',
      updatedAt: '',
    },
    bus: {
      id: 'bus-1',
      companyId: 'co-1',
      plateNumber: 'GT-3052-23',
      model: 'Scania ComfortClass',
      totalSeats: 44,
      seatLayout: { rows: 11, cols: 4 },
      isActive: true,
      createdAt: '',
      updatedAt: '',
    },
    route: {
      id: 'route-1',
      companyId: 'co-1',
      name: 'Accra Circle ↔ Kumasi Kejetia',
      origin: 'Accra Circle',
      destination: 'Kumasi Kejetia',
      distanceKm: 250,
      isActive: true,
      createdAt: '',
    },
    driver: {
      id: 'drv-1',
      userId: 'u-drv-1',
      companyId: 'co-1',
      licenseNo: 'GHA-DR-90231',
      isActive: true,
      createdAt: '',
      user: {
        id: 'u-drv-1',
        name: 'Kofi Mensah',
        phone: '0244111222',
        role: 'DRIVER',
        isVerified: true,
        isSuspended: false,
        createdAt: '',
        updatedAt: '',
      },
    },
  },
  {
    id: 'tr-2',
    busId: 'bus-2',
    routeId: 'route-2',
    companyId: 'co-2',
    driverId: 'drv-2',
    departureTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    status: 'SCHEDULED',
    availableSeats: 12,
    baseFareGhs: 120,
    createdAt: '',
    updatedAt: '',
    company: {
      id: 'co-2',
      name: 'Intercity STC Travel',
      contactPhone: '0200555666',
      contactEmail: 'info@stctravel.com.gh',
      address: 'Kaneshie Terminal, Accra',
      status: 'APPROVED',
      adminId: 'usr-admin-2',
      createdAt: '',
      updatedAt: '',
    },
    bus: {
      id: 'bus-2',
      companyId: 'co-2',
      plateNumber: 'GS-8912-22',
      model: 'Yutong HighDecker',
      totalSeats: 49,
      seatLayout: { rows: 12, cols: 4 },
      isActive: true,
      createdAt: '',
      updatedAt: '',
    },
    route: {
      id: 'route-2',
      companyId: 'co-2',
      name: 'Accra Circle ↔ Tamale Main',
      origin: 'Accra Circle',
      destination: 'Tamale Main',
      distanceKm: 610,
      isActive: true,
      createdAt: '',
    },
    driver: {
      id: 'drv-2',
      userId: 'u-drv-2',
      companyId: 'co-2',
      licenseNo: 'GHA-DR-88123',
      isActive: true,
      createdAt: '',
      user: {
        id: 'u-drv-2',
        name: 'Emmanuel Osei',
        phone: '0200333444',
        role: 'DRIVER',
        isVerified: true,
        isSuspended: false,
        createdAt: '',
        updatedAt: '',
      },
    },
  },
  {
    id: 'tr-3',
    busId: 'bus-3',
    routeId: 'route-3',
    companyId: 'co-3',
    driverId: 'drv-3',
    departureTime: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    status: 'ON_ROUTE',
    availableSeats: 0,
    baseFareGhs: 90,
    createdAt: '',
    updatedAt: '',
    company: {
      id: 'co-3',
      name: 'OA Travel & Tour',
      contactPhone: '0244123987',
      contactEmail: 'onboarding@oatravel.com',
      address: 'Circle Terminal, Accra',
      status: 'APPROVED',
      adminId: 'usr-admin-3',
      createdAt: '',
      updatedAt: '',
    },
    bus: {
      id: 'bus-3',
      companyId: 'co-3',
      plateNumber: 'GT-7712-24',
      model: 'Toyota Coaster',
      totalSeats: 28,
      seatLayout: { rows: 7, cols: 4 },
      isActive: true,
      createdAt: '',
      updatedAt: '',
    },
    route: {
      id: 'route-3',
      companyId: 'co-3',
      name: 'Accra Circle ↔ Takoradi Main',
      origin: 'Accra Circle',
      destination: 'Takoradi Main',
      distanceKm: 220,
      isActive: true,
      createdAt: '',
    },
    driver: {
      id: 'drv-3',
      userId: 'u-drv-3',
      companyId: 'co-3',
      licenseNo: 'GHA-DR-77112',
      isActive: true,
      createdAt: '',
      user: {
        id: 'u-drv-3',
        name: 'Isaac Appiah',
        phone: '0555666777',
        role: 'DRIVER',
        isVerified: true,
        isSuspended: false,
        createdAt: '',
        updatedAt: '',
      },
    },
  },
  {
    id: 'tr-4',
    busId: 'bus-4',
    routeId: 'route-4',
    companyId: 'co-1',
    driverId: 'drv-1',
    departureTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    status: 'COMPLETED',
    availableSeats: 4,
    baseFareGhs: 80,
    createdAt: '',
    updatedAt: '',
    company: {
      id: 'co-1',
      name: 'VIP Jeoun Transport',
      contactPhone: '0244111222',
      contactEmail: 'ops@vipjeoun.gh.com',
      address: 'Circle VIP Terminal, Accra',
      status: 'APPROVED',
      adminId: 'usr-admin-1',
      createdAt: '',
      updatedAt: '',
    },
    bus: {
      id: 'bus-4',
      companyId: 'co-1',
      plateNumber: 'GT-4034-24',
      model: 'Scania ComfortClass',
      totalSeats: 44,
      seatLayout: { rows: 11, cols: 4 },
      isActive: true,
      createdAt: '',
      updatedAt: '',
    },
    route: {
      id: 'route-4',
      companyId: 'co-1',
      name: 'Kumasi Kejetia ↔ Accra Circle',
      origin: 'Kumasi Kejetia',
      destination: 'Accra Circle',
      distanceKm: 250,
      isActive: true,
      createdAt: '',
    },
    driver: {
      id: 'drv-1',
      userId: 'u-drv-1',
      companyId: 'co-1',
      licenseNo: 'GHA-DR-90231',
      isActive: true,
      createdAt: '',
      user: {
        id: 'u-drv-1',
        name: 'Kofi Mensah',
        phone: '0244111222',
        role: 'DRIVER',
        isVerified: true,
        isSuspended: false,
        createdAt: '',
        updatedAt: '',
      },
    },
  },
];

type FilterStatus = 'ALL' | TripStatus;

export default function AdminTripsPage() {
  const [trips, setTrips] = useState<Trip[]>(initialTrips);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  const handleCancelTrip = (id: string) => {
    setTrips((prev) =>
      prev.map((tr) => (tr.id === id ? { ...tr, status: 'CANCELLED' } : tr))
    );
    if (selectedTrip && selectedTrip.id === id) {
      setSelectedTrip((prev) => prev ? { ...prev, status: 'CANCELLED' } : null);
    }
    toast.success('Trip cancelled and passengers notified automatically.');
  };

  const filteredTrips = trips.filter((trip) => {
    if (statusFilter !== 'ALL' && trip.status !== statusFilter) {
      return false;
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const compMatch = trip.company?.name.toLowerCase().includes(query);
      const routeMatch = trip.route?.name.toLowerCase().includes(query);
      const driverMatch = trip.driver?.user?.name.toLowerCase().includes(query);
      const plateMatch = trip.bus?.plateNumber.toLowerCase().includes(query);
      return compMatch || routeMatch || driverMatch || plateMatch;
    }

    return true;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Trips Directory</h1>
        <p className="text-xs text-hop-muted mt-1">
          Monitor all transport dispatches, occupancy levels, and real-time tracking states platform-wide
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status filters */}
        <div className="flex bg-[#f3f3f3] p-1 rounded-xl w-fit overflow-x-auto">
          {(['ALL', 'SCHEDULED', 'BOARDING', 'ON_ROUTE', 'COMPLETED', 'CANCELLED'] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === status
                  ? 'bg-white text-hop-ink shadow-sm'
                  : 'text-hop-muted hover:text-hop-ink'
              }`}
            >
              {status === 'ALL' && 'All Trips'}
              {status === 'ON_ROUTE' && 'En-Route (Live)'}
              {status === 'BOARDING' && 'Boarding'}
              {status === 'SCHEDULED' && 'Scheduled'}
              {status === 'COMPLETED' && 'Completed'}
              {status === 'CANCELLED' && 'Cancelled'}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="w-full md:max-w-xs">
          <Input
            placeholder="Search operator, route, plate..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4 text-hop-muted" />}
          />
        </div>
      </div>

      {/* Trips Table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Transport Operator</th>
                <th className="px-6 py-4">Route Corridor</th>
                <th className="px-6 py-4">Vehicle Details</th>
                <th className="px-6 py-4">Driver Assigned</th>
                <th className="px-6 py-4">Departure Time</th>
                <th className="px-6 py-4 text-center">Occupancy</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {filteredTrips.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-10 text-center font-bold text-hop-muted">
                    No scheduled trips found matching search filters.
                  </td>
                </tr>
              ) : (
                filteredTrips.map((trip) => {
                  const occupiedCount = (trip.bus?.totalSeats || 0) - trip.availableSeats;
                  const occupancyRate = trip.bus?.totalSeats
                    ? Math.round((occupiedCount / trip.bus.totalSeats) * 100)
                    : 0;

                  return (
                    <tr key={trip.id} className="hover:bg-neutral-50/50">
                      <td className="px-6 py-4 text-hop-ink font-bold">{trip.company?.name}</td>
                      <td className="px-6 py-4 text-hop-ink font-bold">{trip.route?.name}</td>
                      <td className="px-6 py-4">
                        <div className="font-mono text-hop-ink">{trip.bus?.plateNumber}</div>
                        <div className="text-[10px] text-hop-muted mt-0.5">{trip.bus?.model}</div>
                      </td>
                      <td className="px-6 py-4 text-hop-ink">
                        {trip.driver?.user?.name || 'Unassigned'}
                      </td>
                      <td className="px-6 py-4">
                        {formatDate(trip.departureTime, 'MMM d')} at {formatTime(trip.departureTime)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="text-hop-ink font-bold font-mono">
                          {occupiedCount} / {trip.bus?.totalSeats} seats
                        </div>
                        <div className="text-[9px] text-neutral-400 mt-0.5 font-bold">
                          {occupancyRate}% filled
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant={
                            trip.status === 'BOARDING'
                              ? 'warning'
                              : trip.status === 'ON_ROUTE'
                              ? 'live'
                              : trip.status === 'COMPLETED'
                              ? 'neutral'
                              : trip.status === 'CANCELLED'
                              ? 'error'
                              : 'info'
                          }
                          size="sm"
                          dot={trip.status === 'BOARDING' || trip.status === 'ON_ROUTE'}
                        >
                          {trip.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedTrip(trip)}
                            className="text-xs font-bold text-hop-orange hover:underline cursor-pointer"
                          >
                            Details
                          </button>
                          {trip.status !== 'CANCELLED' && trip.status !== 'COMPLETED' && (
                            <>
                              <span className="text-neutral-200">|</span>
                              <button
                                onClick={() => handleCancelTrip(trip.id)}
                                className="text-xs font-bold text-red-600 hover:text-red-800 cursor-pointer"
                              >
                                Cancel
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Trip Details Modal */}
      {selectedTrip && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedTrip(null)}
          title={`Trip Details [${selectedTrip.id.toUpperCase()}]`}
          size="md"
        >
          <div className="space-y-6">
            {/* Operator and Status */}
            <div className="flex justify-between items-start border-b border-neutral-100 pb-4">
              <div>
                <h4 className="text-sm font-black text-hop-ink">{selectedTrip.company?.name}</h4>
                <p className="text-xs text-hop-muted font-bold mt-0.5">{selectedTrip.route?.name}</p>
              </div>
              <Badge
                variant={
                  selectedTrip.status === 'BOARDING'
                    ? 'warning'
                    : selectedTrip.status === 'ON_ROUTE'
                    ? 'live'
                    : selectedTrip.status === 'COMPLETED'
                    ? 'neutral'
                    : selectedTrip.status === 'CANCELLED'
                    ? 'error'
                    : 'info'
                }
                size="md"
                dot={selectedTrip.status === 'BOARDING' || selectedTrip.status === 'ON_ROUTE'}
              >
                {selectedTrip.status}
              </Badge>
            </div>

            {/* General Info Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-hop-muted">
              <div>
                <span className="text-[9px] font-black text-neutral-400 uppercase block">Vehicle Assigned</span>
                <span className="text-hop-ink mt-0.5 block flex items-center gap-1 font-bold">
                  <Bus className="w-3.5 h-3.5 text-hop-orange" />
                  {selectedTrip.bus?.plateNumber} ({selectedTrip.bus?.model})
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-neutral-400 uppercase block">Driver Details</span>
                <span className="text-hop-ink mt-0.5 block flex items-center gap-1 font-bold">
                  <User className="w-3.5 h-3.5 text-hop-muted" />
                  {selectedTrip.driver?.user?.name} ({selectedTrip.driver?.licenseNo})
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-neutral-400 uppercase block">Departure Schedule</span>
                <span className="text-hop-ink mt-0.5 block font-bold">
                  {formatDate(selectedTrip.departureTime, 'EEEE, MMMM d, yyyy')} at {formatTime(selectedTrip.departureTime)}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-neutral-400 uppercase block">Seat Fare</span>
                <span className="text-hop-green font-bold mt-0.5 block font-mono">
                  {formatGHS(selectedTrip.baseFareGhs)}
                </span>
              </div>
            </div>

            {/* Travel Stop corridor map list */}
            <div className="bg-[#FBFBFC] border border-neutral-200/60 rounded-xl p-4 space-y-3">
              <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Stop Corridor Path</span>
              <div className="space-y-3 text-xs font-bold">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-hop-orange mt-0.5" />
                  <div>
                    <span className="text-[8px] font-bold text-hop-muted block">ORIGIN TERMINAL</span>
                    <p className="text-hop-ink mt-0.5">{selectedTrip.route?.origin}</p>
                  </div>
                </div>
                <div className="w-[1px] h-4 border-l border-dashed border-neutral-300 ml-[7px]" />
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-hop-green mt-0.5" />
                  <div>
                    <span className="text-[8px] font-bold text-hop-muted block">DESTINATION TERMINAL</span>
                    <p className="text-hop-ink mt-0.5">{selectedTrip.route?.destination}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100">
              {selectedTrip.status === 'ON_ROUTE' && (
                <a
                  href={`/track/${selectedTrip.id}`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-hop-green hover:bg-hop-green-mid text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                >
                  <Compass className="w-4 h-4 animate-spin-slow" />
                  Track Dispatch Location Live
                </a>
              )}
              {selectedTrip.status !== 'CANCELLED' && selectedTrip.status !== 'COMPLETED' && (
                <Button
                  onClick={() => handleCancelTrip(selectedTrip.id)}
                  className="w-full justify-center bg-red-600 hover:bg-red-700 border-none"
                  variant="primary"
                  icon={<XCircle className="w-4 h-4" />}
                >
                  Cancel Trip Operations
                </Button>
              )}
              <button
                onClick={() => setSelectedTrip(null)}
                className="w-full py-3 border border-neutral-200 text-xs font-bold text-hop-ink hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Close details
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
