'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { Users, Plus, Save, Phone, Star, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

interface DriverItem {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  rating: number;
  tripsCompleted: number;
  isActive: boolean;
}

const initialDrivers: DriverItem[] = [
  { id: 'driver-1', name: 'Kofi Mensah', phone: '0244111222', licenseNumber: 'GHA-DR-90231', rating: 4.8, tripsCompleted: 142, isActive: true },
  { id: 'driver-2', name: 'Emmanuel Osei', phone: '0200333444', licenseNumber: 'GHA-DR-88123', rating: 4.9, tripsCompleted: 310, isActive: true },
  { id: 'driver-3', name: 'Isaac Appiah', phone: '0555666777', licenseNumber: 'GHA-DR-77112', rating: 4.6, tripsCompleted: 85, isActive: true },
];

export default function DriversPage() {
  const [drivers, setDrivers] = useState<DriverItem[]>(initialDrivers);
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [license, setLicense] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAddDriver = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    setTimeout(() => {
      const newDriver: DriverItem = {
        id: `driver-${Date.now()}`,
        name,
        phone,
        licenseNumber: license.toUpperCase(),
        rating: 5.0,
        tripsCompleted: 0,
        isActive: true,
      };

      setDrivers((prev) => [newDriver, ...prev]);
      setName('');
      setPhone('');
      setLicense('');
      setShowAddForm(false);
      setSaving(false);
      toast.success(`Driver Profile for ${newDriver.name} created!`);
    }, 1000);
  };

  const toggleDriverStatus = (id: string) => {
    setDrivers((prev) =>
      prev.map((driver) => (driver.id === id ? { ...driver, isActive: !driver.isActive } : driver))
    );
    toast.success('Driver schedule availability status toggled.');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Driver Roster</h1>
          <p className="text-xs text-hop-muted mt-1">Manage transport operators, license credentials and safety profiles</p>
        </div>

        <Button
          size="sm"
          variant={showAddForm ? 'outline' : 'primary'}
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? 'Cancel' : 'New Profile'}
        </Button>
      </div>

      {showAddForm && (
        <Card padding="md" className="border border-neutral-200/80 max-w-xl animate-fade-in-up">
          <h3 className="text-sm font-black text-hop-ink uppercase tracking-wider mb-4 pb-2 border-b border-neutral-100 flex items-center gap-2">
            <Users className="w-4 h-4 text-hop-orange" />
            Add Driver Profile
          </h3>

          <form onSubmit={handleAddDriver} className="space-y-4">
            <Input
              label="Operator Name"
              placeholder="e.g. Kofi Mensah"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Contact Phone"
                placeholder="e.g. 0244111222"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <Input
                label="Ghana Driving License Number"
                placeholder="e.g. GHA-DR-90231"
                value={license}
                onChange={(e) => setLicense(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="submit" loading={saving} size="sm" icon={<Save className="w-3.5 h-3.5" />}>
                Create Profile
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Drivers Roster table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Driver Name</th>
                <th className="px-6 py-4">Phone contact</th>
                <th className="px-6 py-4">Ghana Card/License</th>
                <th className="px-6 py-4 text-center">Safety Rating</th>
                <th className="px-6 py-4 text-center">Trips Completed</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {drivers.map((driver) => (
                <tr key={driver.id} className="hover:bg-neutral-50/50">
                  <td className="px-6 py-4 text-hop-ink font-bold">{driver.name}</td>
                  <td className="px-6 py-4 font-mono">{driver.phone}</td>
                  <td className="px-6 py-4 font-mono">{driver.licenseNumber}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 text-hop-amber font-bold">
                      <Star className="w-3.5 h-3.5 fill-current" /> {driver.rating.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-hop-ink">{driver.tripsCompleted} Trips</td>
                  <td className="px-6 py-4">
                    <Badge variant={driver.isActive ? 'success' : 'neutral'} size="sm" dot={driver.isActive}>
                      {driver.isActive ? 'Available' : 'Resting'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => toggleDriverStatus(driver.id)}
                      className={`text-xs font-bold transition-colors cursor-pointer ${
                        driver.isActive ? 'text-neutral-500 hover:text-hop-dark' : 'text-hop-green hover:underline'
                      }`}
                    >
                      {driver.isActive ? 'Toggle Rest' : 'Set Available'}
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
