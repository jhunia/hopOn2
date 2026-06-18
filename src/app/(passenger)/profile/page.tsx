'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { useAuthStore } from '@/store/auth.store';
import { User, Phone, Mail, CreditCard, Shield, Save, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/shared/ProtectedRoute';

export default function ProfilePage() {
  const { user } = useAuthStore();
  const [name, setName] = useState(user?.name || 'Akwasi Mensah');
  const [phone, setPhone] = useState('0244123456');
  const [email, setEmail] = useState(user?.email || 'akwasi@example.com');
  const [momoProvider, setMomoProvider] = useState('MTN');
  const [momoNumber, setMomoNumber] = useState('0244123456');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success('Profile details saved successfully!', {
        icon: <Check className="w-4 h-4 text-white bg-hop-green rounded-full p-0.5" />,
      });
    }, 1200);
  };

  return (
    <ProtectedRoute>
      <div
        className="min-h-screen pt-24 pb-20 text-white selection:bg-hop-orange selection:text-white"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-white">My Profile</h1>
            <p className="text-sm text-white/60 mt-1">Manage your account credentials and default payment setups</p>
          </div>

        <form onSubmit={handleSave} className="grid md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Avatar & Summary */}
          <div className="md:col-span-4 space-y-6">
            <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl text-center flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-hop-orange/10 flex items-center justify-center text-hop-orange text-3xl font-black mb-4">
                {name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-lg font-bold text-hop-ink">{name}</h2>
              <p className="text-xs text-hop-muted mt-1">{email}</p>
              <div className="mt-4 flex items-center gap-1.5 justify-center">
                <Badge variant="success" size="sm" dot>
                  Verified User
                </Badge>
              </div>
            </Card>

            <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl space-y-3">
              <h3 className="text-xs font-bold text-hop-ink uppercase tracking-wider">Account Tier</h3>
              <p className="text-xs text-hop-muted leading-relaxed">
                Standard passenger tier. Real-time updates, mid-journey boarding notifications, and 24/7 client care options are fully active.
              </p>
            </Card>
          </div>

          {/* Right Column: Editable Forms */}
          <div className="md:col-span-8 space-y-6">
            {/* Personal Details */}
            <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-hop-ink pb-2 border-b border-hop-border/30 flex items-center gap-2">
                <User className="w-4 h-4 text-hop-orange" />
                Personal Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} required />
                <Input label="Phone Number" placeholder="e.g. 0244123456" value={phone} onChange={(e) => setPhone(e.target.value)} required icon={<Phone className="w-4 h-4 text-hop-muted" />} />
              </div>
              <Input label="Email Address" placeholder="email@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required icon={<Mail className="w-4 h-4 text-hop-muted" />} />
            </Card>

            {/* Payment Settings */}
            <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-hop-ink pb-2 border-b border-hop-border/30 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-hop-orange" />
                Momo Payment setup
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-hop-muted uppercase tracking-wider">Default Network</label>
                  <select
                    value={momoProvider}
                    onChange={(e) => setMomoProvider(e.target.value)}
                    className="w-full bg-hop-bg border border-hop-border rounded-xl px-3 py-3.5 text-xs text-hop-ink focus:outline-none focus:ring-1 focus:ring-hop-orange"
                  >
                    <option value="MTN">MTN Mobile Money</option>
                    <option value="Telecel">Telecel Cash</option>
                    <option value="AT">AT Money</option>
                  </select>
                </div>
                <Input label="Momo Wallet Phone" placeholder="e.g. 0244123456" value={momoNumber} onChange={(e) => setMomoNumber(e.target.value)} icon={<Phone className="w-4 h-4 text-hop-muted" />} />
              </div>
            </Card>

            {/* Actions */}
            <div className="flex justify-end gap-3">
              <Button
                type="submit"
                loading={isSaving}
                className="px-8 text-xs font-bold rounded-2xl shadow-lg"
                icon={<Save className="w-4.5 h-4.5" />}
              >
                Save Profile
              </Button>
            </div>
          </div>
        </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}
