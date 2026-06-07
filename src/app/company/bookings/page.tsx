'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import {
  Ticket,
  Search,
  User,
  Calendar,
  MapPin,
  Compass,
  Phone,
  CreditCard,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate, formatTime, formatGHS } from '@/lib/utils';
import type { Booking, BookingStatus } from '@/types';

// Mock bookings list matching VIP Jeoun trips
const initialBookings: Booking[] = [
  {
    id: 'bk-1',
    userId: 'user-101',
    tripId: 'trip-1',
    seatId: 'seat-12',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-kejetia',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    fareGhs: 80,
    platformFeeGhs: 5,
    qrCode: 'bk-1-qr-code-data',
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
      id: 'trip-1',
      busId: 'bus-1',
      routeId: 'route-1',
      companyId: 'company-1',
      departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
      status: 'BOARDING',
      availableSeats: 24,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      bus: {
        id: 'bus-1',
        companyId: 'company-1',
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
        companyId: 'company-1',
        name: 'Accra Circle → Kumasi Kejetia',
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
    tripId: 'trip-1',
    seatId: 'seat-04',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-nkawkaw',
    status: 'BOARDED',
    paymentStatus: 'PAID',
    fareGhs: 55,
    platformFeeGhs: 5,
    qrCode: 'bk-2-qr-code-data',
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
      id: 'trip-1',
      busId: 'bus-1',
      routeId: 'route-1',
      companyId: 'company-1',
      departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
      status: 'BOARDING',
      availableSeats: 24,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      bus: {
        id: 'bus-1',
        companyId: 'company-1',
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
        companyId: 'company-1',
        name: 'Accra Circle → Kumasi Kejetia',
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
      latitude: 6.5510,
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
    id: 'bk-3',
    userId: 'user-103',
    tripId: 'trip-2',
    seatId: 'seat-15',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-tamale',
    status: 'COMPLETED',
    paymentStatus: 'PAID',
    fareGhs: 120,
    platformFeeGhs: 8,
    qrCode: 'bk-3-qr-code-data',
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
      id: 'trip-2',
      busId: 'bus-2',
      routeId: 'route-2',
      companyId: 'company-1',
      departureTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: 'COMPLETED',
      availableSeats: 12,
      baseFareGhs: 120,
      createdAt: '',
      updatedAt: '',
      bus: {
        id: 'bus-2',
        companyId: 'company-1',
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
        companyId: 'company-1',
        name: 'Accra Circle → Tamale Main',
        origin: 'Accra Circle',
        destination: 'Tamale Main',
        distanceKm: 610,
        isActive: true,
        createdAt: '',
      },
    },
    seat: {
      id: 'seat-15',
      busId: 'bus-2',
      seatNumber: 'Seat 15D',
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
      id: 't-3',
      bookingId: 'bk-3',
      ticketNo: 'HOP-VIP-77113',
      issuedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
  {
    id: 'bk-4',
    userId: 'user-104',
    tripId: 'trip-1',
    seatId: 'seat-18',
    boardingStopId: 'stop-circle',
    dropoffStopId: 'stop-kejetia',
    status: 'CANCELLED',
    paymentStatus: 'REFUNDED',
    fareGhs: 80,
    platformFeeGhs: 5,
    qrCode: 'bk-4-qr-code-data',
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
      id: 'trip-1',
      busId: 'bus-1',
      routeId: 'route-1',
      companyId: 'company-1',
      departureTime: new Date(Date.now() + 1.5 * 60 * 60 * 1000).toISOString(),
      status: 'BOARDING',
      availableSeats: 24,
      baseFareGhs: 80,
      createdAt: '',
      updatedAt: '',
      bus: {
        id: 'bus-1',
        companyId: 'company-1',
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
        companyId: 'company-1',
        name: 'Accra Circle → Kumasi Kejetia',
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

type FilterTab = 'ALL' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export default function CompanyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Handle status updates
  const handleUpdateStatus = (id: string, newStatus: BookingStatus) => {
    setBookings((prev) =>
      prev.map((bk) => {
        if (bk.id === id) {
          const updated = { ...bk, status: newStatus };
          if (selectedBooking && selectedBooking.id === id) {
            setSelectedBooking(updated);
          }
          return updated;
        }
        return bk;
      })
    );

    if (newStatus === 'BOARDED') {
      toast.success('Passenger marked as Boarded.');
    } else if (newStatus === 'COMPLETED') {
      toast.success('Passenger alighted. Seat released for Join In-Transit passengers!');
    } else if (newStatus === 'CANCELLED') {
      toast.success('Booking cancelled and marked for refund.');
    }
  };

  // Filters
  const filteredBookings = bookings.filter((booking) => {
    // Tab filter
    if (activeTab === 'ACTIVE' && booking.status !== 'CONFIRMED' && booking.status !== 'BOARDED') {
      return false;
    }
    if (activeTab === 'COMPLETED' && booking.status !== 'COMPLETED') {
      return false;
    }
    if (activeTab === 'CANCELLED' && booking.status !== 'CANCELLED' && booking.status !== 'REFUNDED') {
      return false;
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const nameMatch = booking.user?.name.toLowerCase().includes(query);
      const phoneMatch = booking.user?.phone.includes(query);
      const ticketMatch = booking.ticket?.ticketNo.toLowerCase().includes(query);
      return nameMatch || phoneMatch || ticketMatch;
    }

    return true;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Bookings Ledger</h1>
        <p className="text-xs text-hop-muted mt-1">
          Track seat allocations, mobile money payments, and passenger boarding states for all routes
        </p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Tabs */}
        <div className="flex bg-[#f3f3f3] p-1 rounded-xl w-fit">
          {(['ALL', 'ACTIVE', 'COMPLETED', 'CANCELLED'] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-hop-ink shadow-sm'
                  : 'text-hop-muted hover:text-hop-ink'
              }`}
            >
              {tab === 'ALL' && 'All Bookings'}
              {tab === 'ACTIVE' && 'Upcoming & Active'}
              {tab === 'COMPLETED' && 'Completed'}
              {tab === 'CANCELLED' && 'Cancelled'}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="w-full md:max-w-xs">
          <Input
            placeholder="Search passenger or ticket..."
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
                <th className="px-6 py-4">Ticket / Passenger</th>
                <th className="px-6 py-4">Route & Departure</th>
                <th className="px-6 py-4">Seat Allocated</th>
                <th className="px-6 py-4">Fare Paid</th>
                <th className="px-6 py-4">Booking Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center font-bold text-hop-muted">
                    No bookings found matching filters.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-neutral-50/50">
                    <td className="px-6 py-4">
                      <div className="text-hop-ink font-bold">
                        {booking.ticket?.ticketNo || booking.id.slice(0, 8).toUpperCase()}
                      </div>
                      <div className="text-[10px] text-hop-muted mt-0.5 font-bold flex items-center gap-1">
                        <User className="w-3 h-3 text-hop-orange" /> {booking.user?.name} ({booking.user?.phone})
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-hop-ink font-bold">{booking.trip?.route?.name}</div>
                      <div className="text-[10px] text-hop-muted mt-0.5 flex items-center gap-1 font-mono">
                        <Calendar className="w-3 h-3 text-hop-muted" />
                        {booking.trip?.departureTime
                          ? `${formatDate(booking.trip.departureTime, 'MMM d')} at ${formatTime(booking.trip.departureTime)}`
                          : 'Tomorrow'}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-hop-ink">
                      {booking.seat?.seatNumber}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-hop-green font-bold">{formatGHS(booking.fareGhs)}</div>
                      <div className="text-[9px] font-black uppercase text-hop-green-mid mt-0.5 tracking-wider">
                        {booking.paymentStatus}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-neutral-500">
                      {formatDate(booking.createdAt, 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          booking.status === 'CONFIRMED'
                            ? 'success'
                            : booking.status === 'BOARDED'
                            ? 'info'
                            : booking.status === 'COMPLETED'
                            ? 'neutral'
                            : 'error'
                        }
                        size="sm"
                        dot={booking.status === 'CONFIRMED' || booking.status === 'BOARDED'}
                      >
                        {booking.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedBooking(booking)}
                        className="text-xs font-black text-hop-orange hover:underline cursor-pointer"
                      >
                        View Details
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
          title={`Booking ${selectedBooking.ticket?.ticketNo || selectedBooking.id.slice(0, 8).toUpperCase()}`}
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
                dot={selectedBooking.status === 'CONFIRMED' || selectedBooking.status === 'BOARDED'}
              >
                {selectedBooking.status}
              </Badge>
            </div>

            {/* Travel Path */}
            <div className="space-y-3 bg-[#FBFBFC] border border-neutral-200/60 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-hop-orange mt-0.5" />
                <div>
                  <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Boarding Location</span>
                  <p className="text-xs font-bold text-hop-ink mt-0.5">{selectedBooking.boardingStop?.name}</p>
                </div>
              </div>
              <div className="w-[1px] h-4 border-l border-dashed border-neutral-300 ml-[7px] my-1" />
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-hop-green mt-0.5" />
                <div>
                  <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider">Dropoff Destination</span>
                  <p className="text-xs font-bold text-hop-ink mt-0.5">{selectedBooking.dropoffStop?.name}</p>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 border-y border-neutral-100 py-4 text-xs font-semibold">
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Trip / Vehicle</span>
                <span className="text-hop-ink mt-0.5 block font-bold">
                  {selectedBooking.trip?.bus?.plateNumber} ({selectedBooking.trip?.bus?.model})
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Assigned Seat</span>
                <span className="text-hop-ink mt-0.5 block font-bold font-mono">
                  {selectedBooking.seat?.seatNumber}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Transaction Ref</span>
                <span className="text-hop-ink mt-0.5 block font-mono">pay_vip_884920</span>
              </div>
              <div>
                <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Payment Method</span>
                <span className="text-hop-ink mt-0.5 block flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5 text-hop-muted" /> MTN Mobile Money
                </span>
              </div>
            </div>

            {/* Total breakdown */}
            <div className="flex justify-between items-center bg-hop-orange-light/40 border border-hop-orange-light p-3 rounded-lg text-xs font-bold">
              <span className="text-hop-muted">Passenger Fare Total</span>
              <span className="text-hop-orange font-black text-sm">{formatGHS(selectedBooking.fareGhs)}</span>
            </div>

            {/* Live QR Code (only active if paid/confirmed) */}
            {selectedBooking.status === 'CONFIRMED' && (
              <div className="flex flex-col items-center justify-center p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${selectedBooking.id}`}
                  alt="QR Ticket Code"
                  className="w-28 h-28 mix-blend-multiply"
                />
                <span className="text-[9px] font-bold text-hop-muted mt-2 tracking-widest uppercase">
                  Scan QR during Boarding
                </span>
              </div>
            )}

            {/* Quick Actions Panel */}
            <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100">
              {selectedBooking.status === 'CONFIRMED' && (
                <Button
                  onClick={() => handleUpdateStatus(selectedBooking.id, 'BOARDED')}
                  className="w-full justify-center"
                  variant="primary"
                  icon={<Compass className="w-4 h-4 animate-spin-slow" />}
                >
                  Mark Passenger Boarded
                </Button>
              )}

              {selectedBooking.status === 'BOARDED' && (
                <Button
                  onClick={() => handleUpdateStatus(selectedBooking.id, 'COMPLETED')}
                  className="w-full justify-center bg-hop-green hover:bg-hop-green-mid border-none"
                  variant="primary"
                  icon={<CheckCircle2 className="w-4 h-4" />}
                >
                  Alight Passenger (Trigger Join In-Transit)
                </Button>
              )}

              {(selectedBooking.status === 'CONFIRMED' || selectedBooking.status === 'PENDING') && (
                <button
                  onClick={() => handleUpdateStatus(selectedBooking.id, 'CANCELLED')}
                  className="w-full flex items-center justify-center gap-2 py-3 border border-red-200 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel Booking & Process Refund
                </button>
              )}

              <button
                onClick={() => setSelectedBooking(null)}
                className="w-full flex items-center justify-center gap-2 py-3 border border-neutral-200 text-xs font-bold text-hop-ink hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Close Ticket View
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
