'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatGHS, formatDate, formatTime } from '@/lib/utils';
import {
  TrendingUp,
  Ticket,
  Bus,
  Compass,
  Plus,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import Link from 'next/link';

const stats = [
  { title: 'Today\'s Revenue', value: 'GHS 12,450', change: '+14% vs yesterday', icon: TrendingUp, color: 'text-hop-green bg-hop-green-light' },
  { title: 'Total Bookings', value: '184 Tickets', change: '84% seat capacity avg', icon: Ticket, color: 'text-hop-orange bg-hop-orange-light' },
  { title: 'Active Fleet', value: '18 Buses', change: '2 on standby status', icon: Bus, color: 'text-blue-600 bg-blue-50' },
  { title: 'Schedules Today', value: '24 Trips', change: '6 boarding right now', icon: Compass, color: 'text-purple-600 bg-purple-50' },
];

const todayTrips = [
  { id: 'trip-1', route: 'Accra Circle → Kumasi Kejetia', bus: 'GT-3052-23 (Scania)', departure: new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString(), capacity: '38/44', status: 'BOARDING', driver: 'Kofi Mensah' },
  { id: 'trip-2', route: 'Accra Circle → Tamale Main', bus: 'GS-8912-22 (Yutong)', departure: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(), capacity: '42/45', status: 'SCHEDULED', driver: 'Emmanuel Osei' },
  { id: 'trip-3', route: 'Kumasi Kejetia → Cape Coast', bus: 'GT-7712-24 (Toyota)', departure: new Date(Date.now() - 30 * 60 * 1000).toISOString(), capacity: '26/26', status: 'ON_ROUTE', driver: 'Isaac Appiah' },
  { id: 'trip-4', route: 'Takoradi Terminal → Accra Circle', bus: 'GW-4052-24 (Scania)', departure: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), capacity: '35/44', status: 'COMPLETED', driver: 'George Anan' },
];

export default function CompanyDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome header & quick actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Operator Dashboard</h1>
          <p className="text-xs text-hop-muted mt-1">Real-time control center for VIP Jeoun fleet operations</p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/company/trips">
            <Button size="sm" variant="outline" icon={<Plus className="w-3.5 h-3.5" />}>
              New Trip
            </Button>
          </Link>
          <Link href="/company/buses">
            <Button size="sm" variant="primary" icon={<Plus className="w-3.5 h-3.5" />}>
              Add Bus
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} padding="sm" hover={false} className="border border-neutral-200/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-hop-muted uppercase tracking-wider">{stat.title}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-black text-hop-ink mt-3">{stat.value}</p>
              <span className="text-[10px] font-bold text-hop-green mt-1 block">{stat.change}</span>
            </Card>
          );
        })}
      </div>

      {/* In-Transit Alert Strip */}
      <div className="bg-hop-orange-light/20 border border-hop-orange/20 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-hop-orange/10 flex items-center justify-center text-hop-orange">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-black text-hop-ink uppercase tracking-wider">Join In-Transit Telemetry</h4>
            <p className="text-xs text-hop-muted leading-relaxed mt-0.5">
              4 seats released mid-journey today. Released inventory was successfully booked within an average of 4.2 minutes.
            </p>
          </div>
        </div>
        <Link href="/company/bookings" className="text-xs font-bold text-hop-orange flex items-center gap-1 hover:underline">
          View Releases <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Today's Schedule Table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider">Active Schedules Today</h3>
          <Link href="/company/trips" className="text-xs font-bold text-hop-orange hover:underline flex items-center gap-1">
            See All Schedules <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Route Info</th>
                <th className="px-6 py-4">Bus/Plate</th>
                <th className="px-6 py-4">Driver</th>
                <th className="px-6 py-4">Departure Time</th>
                <th className="px-6 py-4 text-center">Seats Booked</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {todayTrips.map((trip) => (
                <tr key={trip.id} className="hover:bg-neutral-50/50">
                  <td className="px-6 py-4 text-hop-ink font-bold">{trip.route}</td>
                  <td className="px-6 py-4 font-mono">{trip.bus}</td>
                  <td className="px-6 py-4 text-hop-ink">{trip.driver}</td>
                  <td className="px-6 py-4">
                    {formatDate(trip.departure, 'MMM d')} at {formatTime(trip.departure)}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-hop-ink">{trip.capacity}</td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        trip.status === 'BOARDING'
                          ? 'warning'
                          : trip.status === 'ON_ROUTE'
                          ? 'live'
                          : trip.status === 'COMPLETED'
                          ? 'success'
                          : 'neutral'
                      }
                      size="sm"
                      dot={trip.status === 'BOARDING' || trip.status === 'ON_ROUTE'}
                    >
                      {trip.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-center flex items-center justify-center gap-3">
                    <Link href={`/company/trips`}>
                      <span className="text-xs font-bold text-hop-dark hover:text-hop-orange transition-colors cursor-pointer">
                        Manage
                      </span>
                    </Link>
                    {(trip.status === 'BOARDING' || trip.status === 'ON_ROUTE') && (
                      <Link href={`/company/track/${trip.id}`}>
                        <span className="text-xs font-bold text-hop-orange hover:underline transition-colors cursor-pointer">
                          Track
                        </span>
                      </Link>
                    )}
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
