'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { Bus, Plus, Save, Trash2, CheckCircle2, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

interface BusItem {
  id: string;
  plateNumber: string;
  model: string;
  totalSeats: number;
  layoutRows: number;
  layoutCols: number;
  isActive: boolean;
}

const initialBuses: BusItem[] = [
  { id: 'bus-1', plateNumber: 'GT-3052-23', model: 'Scania Marcopolo Tourer', totalSeats: 44, layoutRows: 11, layoutCols: 4, isActive: true },
  { id: 'bus-2', plateNumber: 'GS-8912-22', model: 'Yutong Luxury Coach', totalSeats: 45, layoutRows: 11, layoutCols: 4, isActive: true },
  { id: 'bus-3', plateNumber: 'GT-7712-24', model: 'Toyota Coaster', totalSeats: 26, layoutRows: 6, layoutCols: 4, isActive: true },
];

export default function BusesPage() {
  const [buses, setBuses] = useState<BusItem[]>(initialBuses);
  const [showAddForm, setShowAddForm] = useState(false);
  const [plate, setPlate] = useState('');
  const [model, setModel] = useState('');
  const [rows, setRows] = useState(11);
  const [cols, setCols] = useState(4);
  const [saving, setSaving] = useState(false);

  const handleAddBus = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    setTimeout(() => {
      const newBus: BusItem = {
        id: `bus-${Date.now()}`,
        plateNumber: plate.toUpperCase(),
        model: model || 'Volvo VIP Tourer',
        totalSeats: rows * cols,
        layoutRows: Number(rows),
        layoutCols: Number(cols),
        isActive: true,
      };

      setBuses((prev) => [newBus, ...prev]);
      setPlate('');
      setModel('');
      setRows(11);
      setCols(4);
      setShowAddForm(false);
      setSaving(false);
      toast.success(`Bus ${newBus.plateNumber} added to fleet!`);
    }, 1000);
  };

  const toggleBusStatus = (id: string) => {
    setBuses((prev) =>
      prev.map((bus) => (bus.id === id ? { ...bus, isActive: !bus.isActive } : bus))
    );
    toast.success('Bus status updated successfully.');
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Fleet Management</h1>
          <p className="text-xs text-hop-muted mt-1">Add vehicles, define dynamic cabin configurations and monitor availability</p>
        </div>

        <Button
          size="sm"
          variant={showAddForm ? 'outline' : 'primary'}
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'Add Vehicle'}
        </Button>
      </div>

      {/* Add Bus form container */}
      {showAddForm && (
        <Card padding="md" className="border border-neutral-200/80 max-w-2xl animate-fade-in-up">
          <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider mb-4 pb-2 border-b border-neutral-100 flex items-center gap-2">
            <Bus className="w-4 h-4 text-hop-orange" />
            Add New Fleet Vehicle
          </h3>

          <form onSubmit={handleAddBus} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Plate Number"
                placeholder="e.g. GT-3052-23"
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                required
              />
              <Input
                label="Model / Spec"
                placeholder="e.g. Scania Marcopolo Tourer"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                required
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <Input
                label="Cabin Rows"
                type="number"
                min={2}
                max={15}
                value={rows}
                onChange={(e) => setRows(Number(e.target.value))}
                required
              />
              <Input
                label="Seats Per Row"
                type="number"
                min={2}
                max={6}
                value={cols}
                onChange={(e) => setCols(Number(e.target.value))}
                required
              />
              <div className="flex flex-col justify-end pb-3">
                <span className="text-[10px] font-black text-hop-muted uppercase tracking-wider">Total Seats Capacity</span>
                <span className="text-base font-black text-hop-green mt-1">{rows * cols} Seats</span>
              </div>
            </div>

            {/* Layout grid previewer */}
            <div className="bg-[#FBFBFC] rounded-xl border border-neutral-200/60 p-4">
              <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block mb-2">Cabin Layout preview</span>
              <div className="flex flex-col items-center gap-1.5 overflow-x-auto p-2 border border-neutral-200/40 rounded-lg bg-white max-h-48 scrollbar-hide">
                {Array.from({ length: Math.min(rows, 8) }).map((_, r) => (
                  <div key={r} className="flex gap-2 justify-center">
                    {Array.from({ length: cols }).map((_, c) => (
                      <div key={c} className="w-5 h-5 rounded bg-neutral-200 border border-neutral-300 flex items-center justify-center text-[7px] font-bold text-neutral-500">
                        {String.fromCharCode(65 + c)}{r + 1}
                      </div>
                    ))}
                  </div>
                ))}
                {rows > 8 && <span className="text-[9px] text-hop-muted mt-1 font-bold">... and {rows - 8} more rows</span>}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="submit" loading={saving} size="sm" icon={<Save className="w-3.5 h-3.5" />}>
                Save Fleet Vehicle
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Fleet table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Plate Number</th>
                <th className="px-6 py-4">Model Description</th>
                <th className="px-6 py-4 text-center">Rows × Cols</th>
                <th className="px-6 py-4 text-center">Total Capacity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {buses.map((bus) => (
                <tr key={bus.id} className="hover:bg-neutral-50/50">
                  <td className="px-6 py-4 text-hop-ink font-mono font-bold">{bus.plateNumber}</td>
                  <td className="px-6 py-4 text-hop-ink">{bus.model}</td>
                  <td className="px-6 py-4 text-center font-mono">{bus.layoutRows} × {bus.layoutCols}</td>
                  <td className="px-6 py-4 text-center font-bold text-hop-green">{bus.totalSeats} Seats</td>
                  <td className="px-6 py-4">
                    <Badge variant={bus.isActive ? 'success' : 'neutral'} size="sm" dot={bus.isActive}>
                      {bus.isActive ? 'Active' : 'Standby'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => toggleBusStatus(bus.id)}
                      className={`text-xs font-bold transition-colors cursor-pointer mr-3 ${
                        bus.isActive ? 'text-neutral-500 hover:text-hop-dark' : 'text-hop-green hover:underline'
                      }`}
                    >
                      {bus.isActive ? 'Deactivate' : 'Activate'}
                    </button>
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
