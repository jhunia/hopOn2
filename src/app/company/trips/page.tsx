'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { Compass, Plus, Save, Calendar, Clock, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate, formatTime } from '@/lib/utils';
import Link from 'next/link';

interface TripItem {
  id: string;
  route: string;
  bus: string;
  driver: string;
  departureTime: string;
  baseFareGhs: number;
  status: 'SCHEDULED' | 'BOARDING' | 'ON_ROUTE' | 'COMPLETED';
}

const initialTrips: TripItem[] = [
  { id: 'trip-1', route: 'Accra Circle → Kumasi Kejetia', bus: 'GT-3052-23 (Scania)', driver: 'Kofi Mensah', departureTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), baseFareGhs: 80, status: 'BOARDING' },
  { id: 'trip-2', route: 'Accra Circle → Tamale Main', bus: 'GS-8912-22 (Yutong)', driver: 'Emmanuel Osei', departureTime: new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString(), baseFareGhs: 120, status: 'SCHEDULED' },
];

export default function TripsPage() {
  const [trips, setTrips] = useState<TripItem[]>(initialTrips);
  const [showAddForm, setShowAddForm] = useState(false);
  const [route, setRoute] = useState('Accra Circle → Kumasi Kejetia');
  const [bus, setBus] = useState('GT-3052-23 (Scania)');
  const [driver, setDriver] = useState('Kofi Mensah');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [fare, setFare] = useState('80');
  const [saving, setSaving] = useState(false);

  const handleAddTrip = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    setTimeout(() => {
      const parsedDeparture = new Date(`${date}T${time}`).toISOString();
      const newTrip: TripItem = {
        id: `trip-${Date.now()}`,
        route,
        bus,
        driver,
        departureTime: parsedDeparture,
        baseFareGhs: Number(fare),
        status: 'SCHEDULED',
      };

      setTrips((prev) => [newTrip, ...prev]);
      setShowAddForm(false);
      setSaving(false);
      toast.success('New trip scheduled successfully!');
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Trips Scheduler</h1>
          <p className="text-xs text-hop-muted mt-1">Schedule new bus departures, assign drivers/vehicles and configure base fares</p>
        </div>

        <Button
          size="sm"
          variant={showAddForm ? 'outline' : 'primary'}
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'Schedule Trip'}
        </Button>
      </div>

      {showAddForm && (
        <Card padding="md" className="border border-neutral-200/80 max-w-2xl animate-fade-in-up">
          <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider mb-4 pb-2 border-b border-neutral-100 flex items-center gap-2">
            <Compass className="w-4 h-4 text-hop-orange" />
            Schedule New Departure
          </h3>

          <form onSubmit={handleAddTrip} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-hop-muted uppercase tracking-wider">Select Corridor Route</label>
                <select
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                  className="bg-[#f3f3f3] border border-transparent rounded-lg px-4 py-3.5 text-xs text-hop-ink focus:outline-none focus:bg-white focus:border-hop-dark transition-all cursor-pointer"
                >
                  <option value="Accra Circle → Kumasi Kejetia">Accra Circle → Kumasi Kejetia</option>
                  <option value="Accra Circle → Tamale Main">Accra Circle → Tamale Main</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-hop-muted uppercase tracking-wider">Assign Vehicle (Plate)</label>
                <select
                  value={bus}
                  onChange={(e) => setBus(e.target.value)}
                  className="bg-[#f3f3f3] border border-transparent rounded-lg px-4 py-3.5 text-xs text-hop-ink focus:outline-none focus:bg-white focus:border-hop-dark transition-all cursor-pointer"
                >
                  <option value="GT-3052-23 (Scania)">GT-3052-23 (Scania)</option>
                  <option value="GS-8912-22 (Yutong)">GS-8912-22 (Yutong)</option>
                  <option value="GT-7712-24 (Toyota)">GT-7712-24 (Toyota)</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-hop-muted uppercase tracking-wider">Assign Driver</label>
                <select
                  value={driver}
                  onChange={(e) => setDriver(e.target.value)}
                  className="bg-[#f3f3f3] border border-transparent rounded-lg px-4 py-3.5 text-xs text-hop-ink focus:outline-none focus:bg-white focus:border-hop-dark transition-all cursor-pointer"
                >
                  <option value="Kofi Mensah">Kofi Mensah</option>
                  <option value="Emmanuel Osei">Emmanuel Osei</option>
                  <option value="Isaac Appiah">Isaac Appiah</option>
                </select>
              </div>

              <Input
                label="Base Ticket Fare (GHS)"
                type="number"
                placeholder="e.g. 80"
                value={fare}
                onChange={(e) => setFare(e.target.value)}
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Departure Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <Input
                label="Departure Time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="submit" loading={saving} size="sm" icon={<Save className="w-3.5 h-3.5" />}>
                Publish Departure Schedule
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Scheduled Trips table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Corridor Route</th>
                <th className="px-6 py-4">Assigned Bus</th>
                <th className="px-6 py-4">Assigned Driver</th>
                <th className="px-6 py-4">Departure Time</th>
                <th className="px-6 py-4 text-center">Ticket Fare</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {trips.map((trip) => (
                <tr key={trip.id} className="hover:bg-neutral-50/50">
                  <td className="px-6 py-4 text-hop-ink font-bold">{trip.route}</td>
                  <td className="px-6 py-4 font-mono">{trip.bus}</td>
                  <td className="px-6 py-4 text-hop-ink">{trip.driver}</td>
                  <td className="px-6 py-4">
                    {formatDate(trip.departureTime, 'MMM d')} at {formatTime(trip.departureTime)}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-hop-ink">GHS {trip.baseFareGhs.toFixed(2)}</td>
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
                  <td className="px-6 py-4 text-center">
                    {(trip.status === 'BOARDING' || trip.status === 'ON_ROUTE') ? (
                      <Link href={`/company/track/${trip.id}`}>
                        <span className="text-xs font-bold text-hop-orange hover:underline cursor-pointer">
                          Track Live
                        </span>
                      </Link>
                    ) : (
                      <span className="text-neutral-300 font-bold">—</span>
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
