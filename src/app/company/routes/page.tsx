'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { Map, Plus, Trash2, ArrowRight, Save, Navigation } from 'lucide-react';
import toast from 'react-hot-toast';

interface RouteStop {
  name: string;
  distanceKm: number;
}

interface RouteItem {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distanceKm: number;
  stops: RouteStop[];
  isActive: boolean;
}

const initialRoutes: RouteItem[] = [
  {
    id: 'route-1',
    name: 'Accra Circle to Kumasi Kejetia',
    origin: 'Accra Circle Terminal',
    destination: 'Kumasi Kejetia Terminal',
    distanceKm: 270,
    stops: [
      { name: 'Nsawam Junction Stop', distanceKm: 40 },
      { name: 'Suhum Highway stop', distanceKm: 75 },
      { name: 'Nkawkaw Bypass Stop', distanceKm: 160 },
    ],
    isActive: true,
  },
  {
    id: 'route-2',
    name: 'Accra Circle to Tamale Main',
    origin: 'Accra Circle Terminal',
    destination: 'Tamale Main Bus Terminal',
    distanceKm: 650,
    stops: [
      { name: 'Kumasi Kejetia Bypass', distanceKm: 270 },
      { name: 'Kintampo Rest stop', distanceKm: 420 },
    ],
    isActive: true,
  },
];

export default function RoutesPage() {
  const [routes, setRoutes] = useState<RouteItem[]>(initialRoutes);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [distance, setDistance] = useState('');
  const [stops, setStops] = useState<RouteStop[]>([]);
  const [newStopName, setNewStopName] = useState('');
  const [newStopDistance, setNewStopDistance] = useState('');
  const [saving, setSaving] = useState(false);

  const addStopToBuilder = () => {
    if (!newStopName || !newStopDistance) {
      toast.error('Stop name and distance are required.');
      return;
    }
    setStops((prev) => [...prev, { name: newStopName, distanceKm: Number(newStopDistance) }]);
    setNewStopName('');
    setNewStopDistance('');
  };

  const removeStopFromBuilder = (index: number) => {
    setStops((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddRoute = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    setTimeout(() => {
      const newRoute: RouteItem = {
        id: `route-${Date.now()}`,
        name: name || `${origin} to ${destination}`,
        origin,
        destination,
        distanceKm: Number(distance),
        stops: [...stops],
        isActive: true,
      };

      setRoutes((prev) => [newRoute, ...prev]);
      setName('');
      setOrigin('');
      setDestination('');
      setDistance('');
      setStops([]);
      setShowAddForm(false);
      setSaving(false);
      toast.success('Route configuration registered successfully!');
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Routes Management</h1>
          <p className="text-xs text-hop-muted mt-1">Configure active corridors, stops sequence, and inter-city distance markers</p>
        </div>

        <Button
          size="sm"
          variant={showAddForm ? 'outline' : 'primary'}
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'New Corridor'}
        </Button>
      </div>

      {showAddForm && (
        <Card padding="md" className="border border-neutral-200/80 max-w-3xl animate-fade-in-up">
          <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider mb-4 pb-2 border-b border-neutral-100 flex items-center gap-2">
            <Map className="w-4 h-4 text-hop-orange" />
            Configure Route Corridor
          </h3>

          <form onSubmit={handleAddRoute} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Custom Route Name"
                placeholder="e.g. Accra to Kumasi VIP Express"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Total Distance (KM)"
                type="number"
                placeholder="e.g. 270"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                required
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Origin Station"
                placeholder="e.g. Accra Circle Terminal"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                required
              />
              <Input
                label="Destination Station"
                placeholder="e.g. Kumasi Kejetia Terminal"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
            </div>

            {/* Intermediate Stops Builder */}
            <div className="bg-[#FBFBFC] rounded-xl border border-neutral-200/80 p-5 space-y-4">
              <h4 className="text-xs font-black text-hop-ink uppercase tracking-wider">Intermediate Stations Builder</h4>

              {/* Stop Inputs */}
              <div className="flex flex-col sm:flex-row gap-3 items-end">
                <div className="flex-1">
                  <Input
                    label="Station/Stop Name"
                    placeholder="e.g. Nkawkaw Bypass"
                    value={newStopName}
                    onChange={(e) => setNewStopName(e.target.value)}
                  />
                </div>
                <div className="w-full sm:w-40">
                  <Input
                    label="Distance from Origin (KM)"
                    type="number"
                    placeholder="e.g. 160"
                    value={newStopDistance}
                    onChange={(e) => setNewStopDistance(e.target.value)}
                  />
                </div>
                <Button type="button" size="md" variant="outline" onClick={addStopToBuilder}>
                  Add Stop
                </Button>
              </div>

              {/* Added stops list */}
              {stops.length > 0 && (
                <div className="border border-neutral-200/40 rounded-lg p-3 bg-white space-y-2">
                  <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Stop sequence</span>
                  <div className="divide-y divide-neutral-100 text-xs font-semibold text-hop-ink">
                    {stops.map((stop, index) => (
                      <div key={index} className="py-2.5 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-hop-orange/10 flex items-center justify-center text-[10px] font-bold text-hop-orange">
                            {index + 1}
                          </span>
                          {stop.name}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-hop-muted font-mono">{stop.distanceKm} KM</span>
                          <button
                            type="button"
                            onClick={() => removeStopFromBuilder(index)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="submit" loading={saving} size="sm" icon={<Save className="w-3.5 h-3.5" />}>
                Save Route Corridor
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Routes List */}
      <div className="grid md:grid-cols-2 gap-6">
        {routes.map((route) => (
          <Card key={route.id} padding="md" className="border border-neutral-200/80 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider">{route.name}</h3>
                <span className="text-xs text-hop-muted mt-1 block">Total Distance: <strong className="font-mono text-hop-orange">{route.distanceKm} KM</strong></span>
              </div>
              <Badge variant="success" size="sm">Active</Badge>
            </div>

            {/* Timeline */}
            <div className="border border-neutral-100 bg-[#FBFBFC] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-black text-hop-ink">
                <Navigation className="w-4 h-4 text-hop-orange" />
                <span>Station List</span>
              </div>

              <div className="relative border-l border-neutral-200 pl-4 space-y-2.5 ml-1.5 text-xs text-hop-muted">
                {/* Origin */}
                <div className="relative">
                  <div className="absolute -left-[20.5px] top-1 w-2 h-2 rounded-full bg-hop-dark" />
                  <span className="font-bold text-hop-ink">{route.origin}</span>
                  <span className="text-[10px] text-hop-muted font-bold ml-2">(Start)</span>
                </div>

                {/* Stops */}
                {route.stops.map((stop, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[20.5px] top-1 w-2 h-2 rounded-full bg-hop-orange" />
                    <span>{stop.name}</span>
                    <span className="text-[10px] font-mono font-bold ml-2">({stop.distanceKm} KM)</span>
                  </div>
                ))}

                {/* Destination */}
                <div className="relative">
                  <div className="absolute -left-[20.5px] top-1 w-2 h-2 rounded-full bg-hop-green" />
                  <span className="font-bold text-hop-ink">{route.destination}</span>
                  <span className="text-[10px] text-hop-muted font-bold ml-2">({route.distanceKm} KM Destination)</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
