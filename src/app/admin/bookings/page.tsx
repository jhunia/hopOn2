'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import {
  Ticket,
  Search,
  User,
  Building2,
  Calendar,
  CreditCard,
  MapPin,
  XCircle,
  Clock,
  Phone,
  Mail,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate, formatTime, formatGHS } from '@/lib/utils';
import type { Booking, BookingStatus } from '@/types';

// Mock list of bookings across multiple companies
const initialBookings: Booking[] = [
  {
    id: 'bk-1',
    userId: 'user-101',
    tripId: 'tr-1',
    seatId: 'seat-12',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-kejetia',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    fareGhs: 80,
    platformFeeGhs: 5,
    qrCode: 'bk-1-qr',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    user: {
      id: 'user-101',
      name: 'John Mahama',
      phone: '0244555666',
      email: 'john.mahama@gmail.com',
      role: 'PASSENGER',
      isVerified: true,
      isSuspended: false,
      createdAt: '',
      updatedAt: '',
    },
    trip: {
      id: 'tr-1',
      busId: 'bus-1',
      routeId: 'route-1',
      companyId: 'co-1',
      departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
      status: 'BOARDING',
      availableSeats: 20,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      company: {
        id: 'co-1',
        name: 'VIP Jeoun Transport',
        contactPhone: '',
        contactEmail: '',
        address: '',
        status: 'APPROVED',
        adminId: '',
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
    },
    seat: {
      id: 'seat-12',
      busId: 'bus-1',
      seatNumber: 'Seat 12B',
      isWindow: false,
      createdAt: '',
    },
    boardingStop: {
      id: 'stop-circle',
      routeId: 'route-1',
      name: 'Circle VIP Terminal',
      sequenceNo: 1,
      distanceFromOriginKm: 0,
      estimatedMinutesFromOrigin: 0,
      latitude: 5.5601,
      longitude: -0.2078,
    },
    dropoffStop: {
      id: 'stop-kejetia',
      routeId: 'route-1',
      name: 'Kumasi Kejetia Terminal',
      sequenceNo: 2,
      distanceFromOriginKm: 250,
      estimatedMinutesFromOrigin: 270,
      latitude: 6.6953,
      longitude: -1.6244,
    },
    ticket: {
      id: 't-1',
      bookingId: 'bk-1',
      ticketNo: 'HOP-VIP-90234',
      issuedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    id: 'bk-2',
    userId: 'user-102',
    tripId: 'tr-1',
    seatId: 'seat-04',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-nkawkaw',
    status: 'BOARDED',
    paymentStatus: 'PAID',
    fareGhs: 55,
    platformFeeGhs: 5,
    qrCode: 'bk-2-qr',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    user: {
      id: 'user-102',
      name: 'Ama Konadu',
      phone: '0200888999',
      email: 'ama.konadu@yahoo.com',
      role: 'PASSENGER',
      isVerified: true,
      isSuspended: false,
      createdAt: '',
      updatedAt: '',
    },
    trip: {
      id: 'tr-1',
      busId: 'bus-1',
      routeId: 'route-1',
      companyId: 'co-1',
      departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
      status: 'BOARDING',
      availableSeats: 20,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      company: {
        id: 'co-1',
        name: 'VIP Jeoun Transport',
        contactPhone: '',
        contactEmail: '',
        address: '',
        status: 'APPROVED',
        adminId: '',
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
    },
    seat: {
      id: 'seat-04',
      busId: 'bus-1',
      seatNumber: 'Seat 04A',
      isWindow: true,
      createdAt: '',
    },
    boardingStop: {
      id: 'stop-circle',
      routeId: 'route-1',
      name: 'Circle VIP Terminal',
      sequenceNo: 1,
      distanceFromOriginKm: 0,
      estimatedMinutesFromOrigin: 0,
      latitude: 5.5601,
      longitude: -0.2078,
    },
    dropoffStop: {
      id: 'stop-nkawkaw',
      routeId: 'route-1',
      name: 'Nkawkaw Bypass Stop',
      sequenceNo: 2,
      distanceFromOriginKm: 140,
      estimatedMinutesFromOrigin: 150,
      latitude: 6.551,
      longitude: -0.7667,
    },
    ticket: {
      id: 't-2',
      bookingId: 'bk-2',
      ticketNo: 'HOP-VIP-88124',
      issuedAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    id: 'bk-5',
    userId: 'user-105',
    tripId: 'tr-2',
    seatId: 'seat-10',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-tamale',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    fareGhs: 120,
    platformFeeGhs: 8,
    qrCode: 'bk-5-qr',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    user: {
      id: 'user-105',
      name: 'Faustina Mensah',
      phone: '0555909012',
      email: 'fausti.mensah@outlook.com',
      role: 'PASSENGER',
      isVerified: true,
      isSuspended: false,
      createdAt: '',
      updatedAt: '',
    },
    trip: {
      id: 'tr-2',
      busId: 'bus-2',
      routeId: 'route-2',
      companyId: 'co-2',
      departureTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
      status: 'SCHEDULED',
      availableSeats: 12,
      baseFareGhs: 120,
      createdAt: '',
      updatedAt: '',
      company: {
        id: 'co-2',
        name: 'Intercity STC Travel',
        contactPhone: '',
        contactEmail: '',
        address: '',
        status: 'APPROVED',
        adminId: '',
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
    },
    seat: {
      id: 'seat-10',
      busId: 'bus-2',
      seatNumber: 'Seat 10C',
      isWindow: false,
      createdAt: '',
    },
    boardingStop: {
      id: 'stop-circle',
      routeId: 'route-2',
      name: 'Circle VIP Terminal',
      sequenceNo: 1,
      distanceFromOriginKm: 0,
      estimatedMinutesFromOrigin: 0,
      latitude: 5.5601,
      longitude: -0.2078,
    },
    dropoffStop: {
      id: 'stop-tamale',
      routeId: 'route-2',
      name: 'Tamale Main Station',
      sequenceNo: 3,
      distanceFromOriginKm: 610,
      estimatedMinutesFromOrigin: 600,
      latitude: 9.4007,
      longitude: -0.8393,
    },
    ticket: {
      id: 't-5',
      bookingId: 'bk-5',
      ticketNo: 'HOP-STC-12903',
      issuedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    id: 'bk-3',
    userId: 'user-103',
    tripId: 'tr-4',
    seatId: 'seat-15',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-tamale',
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    fareGhs: 120,
    platformFeeGhs: 8,
    qrCode: 'bk-3-qr',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    user: {
      id: 'user-103',
      name: 'Kwame Mensah',
      phone: '0555111222',
      email: 'kwame.mensah@outlook.com',
      role: 'PASSENGER',
      isVerified: true,
      isSuspended: false,
      createdAt: '',
      updatedAt: '',
    },
    trip: {
      id: 'tr-4',
      busId: 'bus-4',
      routeId: 'route-4',
      companyId: 'co-1',
      departureTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: 'COMPLETED',
      availableSeats: 4,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      company: {
        id: 'co-1',
        name: 'VIP Jeoun Transport',
        contactPhone: '',
        contactEmail: '',
        address: '',
        status: 'APPROVED',
        adminId: '',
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
    },
    seat: {
      id: 'seat-15',
      busId: 'bus-4',
      seatNumber: 'Seat 15D',
      isWindow: false,
      createdAt: '',
    },
    boardingStop: {
      id: 'stop-circle',
      routeId: 'route-4',
      name: 'Circle VIP Terminal',
      sequenceNo: 1,
      distanceFromOriginKm: 0,
      estimatedMinutesFromOrigin: 0,
      latitude: 5.5601,
      longitude: -0.2078,
    },
    dropoffStop: {
      id: 'stop-tamale',
      routeId: 'route-4',
      name: 'Tamale Main Station',
      sequenceNo: 3,
      distanceFromOriginKm: 610,
      estimatedMinutesFromOrigin: 600,
      latitude: 9.4007,
      longitude: -0.8393,
    },
    ticket: {
      id: 't-3',
      bookingId: 'bk-3',
      ticketNo: 'HOP-VIP-77113',
      issuedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    id: 'bk-4',
    userId: 'user-104',
    tripId: 'tr-1',
    seatId: 'seat-18',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-kejetia',
    status: 'CANCELLED',
    paymentStatus: 'REFUNDED',
    fareGhs: 80,
    platformFeeGhs: 5,
    qrCode: 'bk-4-qr',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    user: {
      id: 'user-104',
      name: 'Abena Osei',
      phone: '0244123456',
      email: 'abena.osei@gmail.com',
      role: 'PASSENGER',
      isVerified: true,
      isSuspended: false,
      createdAt: '',
      updatedAt: '',
    },
    trip: {
      id: 'tr-1',
      busId: 'bus-1',
      routeId: 'route-1',
      companyId: 'co-1',
      departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
      status: 'BOARDING',
      availableSeats: 20,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      company: {
        id: 'co-1',
        name: 'VIP Jeoun Transport',
        contactPhone: '',
        contactEmail: '',
        address: '',
        status: 'APPROVED',
        adminId: '',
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
    },
    seat: {
      id: 'seat-18',
      busId: 'bus-1',
      seatNumber: 'Seat 18C',
      isWindow: false,
      createdAt: '',
    },
    boardingStop: {
      id: 'stop-circle',
      routeId: 'route-1',
      name: 'Circle VIP Terminal',
      sequenceNo: 1,
      distanceFromOriginKm: 0,
      estimatedMinutesFromOrigin: 0,
      latitude: 5.5601,
      longitude: -0.2078,
    },
    dropoffStop: {
      id: 'stop-kejetia',
      routeId: 'route-1',
      name: 'Kumasi Kejetia Terminal',
      sequenceNo: 2,
      distanceFromOriginKm: 250,
      estimatedMinutesFromOrigin: 270,
      latitude: 6.6953,
      longitude: -1.6244,
    },
    ticket: {
      id: 't-4',
      bookingId: 'bk-4',
      ticketNo: 'HOP-VIP-66113',
      issuedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
];

type FilterStatus = 'ALL' | BookingStatus;

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const handleCancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((bk) => {
        if (bk.id === id) {
          const updated = {
            ...bk,
            status: 'CANCELLED' as BookingStatus,
            paymentStatus: 'REFUNDED' as any,
          };
          if (selectedBooking && selectedBooking.id === id) {
            setSelectedBooking(updated);
          }
          return updated;
        }
        return bk;
      })
    );
    toast.success('Ticket reservation cancelled and full GHS refund processed via Paystack.');
  };

  const filteredBookings = bookings.filter((bk) => {
    if (statusFilter !== 'ALL' && bk.status !== statusFilter) {
      return false;
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const nameMatch = bk.user?.name.toLowerCase().includes(query);
      const ticketMatch = bk.ticket?.ticketNo.toLowerCase().includes(query);
      const phoneMatch = bk.user?.phone.includes(query);
      const companyMatch = bk.trip?.company?.name.toLowerCase().includes(query);
      const routeMatch = bk.trip?.route?.name.toLowerCase().includes(query);
      return nameMatch || ticketMatch || phoneMatch || companyMatch || routeMatch;
    }

    return true;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Bookings Ledger</h1>
        <p className="text-xs text-hop-muted mt-1">
          Monitor platform-wide passenger ticketing transactions, billing references and boarding states
        </p>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Filters */}
        <div className="flex bg-[#f3f3f3] p-1 rounded-xl w-fit overflow-x-auto">
          {(['ALL', 'CONFIRMED', 'BOARDED', 'COMPLETED', 'CANCELLED'] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                statusFilter === status
                  ? 'bg-white text-hop-ink shadow-sm'
                  : 'text-hop-muted hover:text-hop-ink'
              }`}
            >
              {status === 'ALL' && 'All Bookings'}
              {status === 'CONFIRMED' && 'Confirmed'}
              {status === 'BOARDED' && 'Boarded'}
              {status === 'COMPLETED' && 'Completed'}
              {status === 'CANCELLED' && 'Cancelled'}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="w-full md:max-w-xs">
          <Input
            placeholder="Search passenger, ticket, route..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4 text-hop-muted" />}
          />
        </div>
      </div>

      {/* Bookings Table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Ticket ID / Passenger</th>
                <th className="px-6 py-4">Fleet Operator</th>
                <th className="px-6 py-4">Route Details</th>
                <th className="px-6 py-4">Seat / Bus</th>
                <th className="px-6 py-4">Total Fare</th>
                <th className="px-6 py-4">Booking Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-10 text-center font-bold text-hop-muted">
                    No bookings found matching selected filters.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((bk) => (
                  <tr key={bk.id} className="hover:bg-neutral-50/50">
                    <td className="px-6 py-4 font-bold">
                      <div className="text-hop-ink">
                        {bk.ticket?.ticketNo || bk.id.slice(0, 8).toUpperCase()}
                      </div>
                      <div className="text-[10px] text-hop-muted font-bold mt-0.5">
                        {bk.user?.name} ({bk.user?.phone})
                      </div>
                    </td>
                    <td className="px-6 py-4 text-hop-ink font-bold">{bk.trip?.company?.name}</td>
                    <td className="px-6 py-4">
                      <div className="text-hop-ink font-bold">{bk.trip?.route?.name}</div>
                      <div className="text-[10px] text-neutral-400 font-mono mt-0.5">
                        {bk.trip?.departureTime
                          ? `${formatDate(bk.trip.departureTime, 'MMM d')} at ${formatTime(bk.trip.departureTime)}`
                          : 'Tomorrow'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-mono font-bold text-hop-ink">{bk.seat?.seatNumber}</div>
                      <div className="text-[10px] text-hop-muted font-mono mt-0.5">{bk.trip?.bus?.plateNumber}</div>
                    </td>
                    <td className="px-6 py-4 font-bold text-hop-green">
                      <div>{formatGHS(bk.fareGhs)}</div>
                      <div className="text-[9px] text-neutral-400 font-bold mt-0.5">
                        + {formatGHS(bk.platformFeeGhs)} Fee
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-neutral-500">
                      {formatDate(bk.createdAt, 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          bk.status === 'CONFIRMED'
                            ? 'success'
                            : bk.status === 'BOARDED'
                            ? 'info'
                            : bk.status === 'COMPLETED'
                            ? 'neutral'
                            : 'error'
                        }
                        size="sm"
                      >
                        {bk.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedBooking(bk)}
                        className="text-xs font-bold text-hop-orange hover:underline cursor-pointer"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedBooking(null)}
          title={`Booking details [${selectedBooking.id.toUpperCase()}]`}
          size="md"
        >
          <div className="space-y-6">
            {/* Passenger Header */}
            <div className="flex items-start justify-between border-b border-neutral-100 pb-4">
              <div>
                <h4 className="text-sm font-black text-hop-ink">{selectedBooking.user?.name}</h4>
                <p className="text-xs text-hop-muted flex items-center gap-1.5 mt-1 font-mono">
                  <Phone className="w-3.5 h-3.5 text-hop-muted" /> {selectedBooking.user?.phone}
                </p>
                <p className="text-[10px] text-neutral-400 mt-0.5 font-mono">{selectedBooking.user?.email}</p>
              </div>
              <Badge
                variant={
                  selectedBooking.status === 'CONFIRMED'
                    ? 'success'
                    : selectedBooking.status === 'BOARDED'
                    ? 'info'
                    : selectedBooking.status === 'COMPLETED'
                    ? 'neutral'
                    : 'error'
                }
                size="md"
              >
                {selectedBooking.status}
              </Badge>
            </div>

            {/* Travel Path */}
            <div className="space-y-3 bg-[#FBFBFC] border border-neutral-200/60 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-hop-orange mt-0.5" />
                <div>
                  <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Boarding Terminal</span>
                  <p className="text-xs font-bold text-hop-ink mt-0.5">{selectedBooking.boardingStop?.name}</p>
                </div>
              </div>
              <div className="w-[1px] h-4 border-l border-dashed border-neutral-300 ml-[7px] my-1" />
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-hop-green mt-0.5" />
                <div>
                  <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Dropoff Terminal</span>
                  <p className="text-xs font-bold text-hop-ink mt-0.5">{selectedBooking.dropoffStop?.name}</p>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 border-y border-neutral-100 py-4 text-xs font-semibold">
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Operator Service</span>
                <span className="text-hop-ink mt-0.5 block font-bold">
                  {selectedBooking.trip?.company?.name}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Seat / Vehicle</span>
                <span className="text-hop-ink mt-0.5 block font-bold font-mono">
                  {selectedBooking.seat?.seatNumber} ({selectedBooking.trip?.bus?.plateNumber})
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Transaction reference</span>
                <span className="text-hop-ink mt-0.5 block font-mono">pay_vip_884920</span>
              </div>
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Billing method</span>
                <span className="text-hop-ink mt-0.5 block flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-hop-muted" /> MTN Mobile Money
                </span>
              </div>
            </div>

            {/* Total financial breakdown */}
            <div className="space-y-2 text-xs font-semibold text-hop-muted bg-hop-orange-light/20 border border-hop-orange-light/40 p-4 rounded-xl">
              <div className="flex justify-between">
                <span>Passenger Ticket Fare</span>
                <span className="text-hop-ink font-mono">{formatGHS(selectedBooking.fareGhs)}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Convenience Fee</span>
                <span className="text-hop-ink font-mono">{formatGHS(selectedBooking.platformFeeGhs)}</span>
              </div>
              <div className="flex justify-between border-t border-hop-orange-light pt-2 font-bold text-hop-ink">
                <span>Gross Paid Amount</span>
                <span className="text-hop-orange font-black text-sm font-mono">
                  {formatGHS(selectedBooking.fareGhs + selectedBooking.platformFeeGhs)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100">
              {selectedBooking.status !== 'CANCELLED' && selectedBooking.status !== 'COMPLETED' && (
                <Button
                  onClick={() => handleCancelBooking(selectedBooking.id)}
                  className="w-full justify-center bg-red-600 hover:bg-red-700 border-none"
                  variant="primary"
                  icon={<XCircle className="w-4 h-4" />}
                >
                  Cancel & Void Ticket Transaction
                </Button>
              )}
              <button
                onClick={() => setSelectedBooking(null)}
                className="w-full py-3 border border-neutral-200 text-xs font-bold text-hop-ink hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Close Ticket details
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
