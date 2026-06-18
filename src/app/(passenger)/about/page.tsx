'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import {
  Building2,
  TrendingUp,
  Map,
  Compass,
  Users,
  CheckCircle,
  Mail,
  Phone,
  Briefcase,
  Zap,
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AboutCompaniesPage() {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [fleetSize, setFleetSize] = useState('1-10');
  const [submitting, setSubmitting] = useState(false);

  const handleRegisterInterest = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Submitting partnership request...',
        success: 'Thank you! Our fleet team will contact you within 24 hours.',
        error: 'Failed to submit request.',
      }
    ).then(() => {
      setCompanyName('');
      setContactPerson('');
      setPhone('');
      setEmail('');
      setSubmitting(false);
    });
  };

  return (
    <div
      className="min-h-screen pt-20 text-white selection:bg-hop-orange selection:text-white"
      style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.90) 100%), url("/images/luxury-hero.png") center/cover no-repeat' }}
    >

      {/* Hero Banner Header */}
      <section className="relative py-20 overflow-hidden border-b border-white/10">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <Badge variant="warning" className="mb-6 font-bold uppercase tracking-wider text-xs">
              hopOn for Fleet Operators
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
              Digitize your bus fleet. Increase capacity utilization.
            </h1>
            <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-2xl">
              Partner with hopOn to access West Africa's smartest long-distance ticket broker and live tracking system. Unlock the power of automated seat release mid-journey with Join In-Transit.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-hop-orange/10 flex items-center justify-center text-hop-orange mb-5">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-hop-ink mb-2">Join In-Transit Telemetry</h3>
            <p className="text-xs text-hop-muted leading-relaxed">
              Instantly free up seats when passengers alight mid-route. Automatically lists available seats to waitlisted passengers at upcoming transit stops, boosting seat yield by up to 28%.
            </p>
          </Card>

          <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-hop-green/10 flex items-center justify-center text-hop-green mb-5">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-hop-ink mb-2">Cashless Escrow Settles</h3>
            <p className="text-xs text-hop-muted leading-relaxed">
              Accept MTN MoMo, Telecel Cash, AirtelTigo, and Credit Cards securely. Automated payouts settle directly into your corporate bank accounts within 24 hours of scheduled trip departure.
            </p>
          </Card>

          <Card padding="md" className="bg-white/85 backdrop-blur-3xl border border-white/50 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-5">
              <Map className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-hop-ink mb-2">Fleet Operations Control</h3>
            <p className="text-xs text-hop-muted leading-relaxed">
              Monitor active drivers, assign buses, customize seat configurations (rows/columns), schedule departures, and track live GPS coordinates on interactive operator dashboards.
            </p>
          </Card>
        </div>
      </section>

      {/* Operator Lead Generation & Testimonies split */}
      <section className="border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column — Marketing text & Quotes */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-3xl font-black text-white tracking-tight">
                  Trusted by West Africa's leading transport operators
                </h2>
                <p className="text-sm text-white/60 mt-3 leading-relaxed max-w-xl">
                  Hundreds of buses are tracking their telemetry and receiving cashless mobile bookings daily. See what terminal managers have to say.
                </p>
              </div>

              {/* Quotes Testimonials */}
              <div className="space-y-6">
                <blockquote className="border-l-4 border-hop-orange pl-5 py-2">
                  <p className="text-xs italic text-white/80 font-medium leading-relaxed">
                    "Before hopOn, when a passenger got off at Nkawkaw on an Accra-Kumasi trip, their seat stayed empty. With Join In-Transit, that seat is automatically booked by waitlisted passengers at Nkawkaw. Our average revenue per trip increased by 22%."
                  </p>
                  <cite className="block text-[10px] font-bold uppercase tracking-wider text-white/40 mt-2 not-italic">
                    — Kofi Jeoun, Terminal Director at VIP Jeoun Logistics
                  </cite>
                </blockquote>

                <blockquote className="border-l-4 border-hop-green pl-5 py-2">
                  <p className="text-xs italic text-white/80 font-medium leading-relaxed">
                    "Managing drivers and vehicles in multiple terminals was a logistics headache. hopOn gave us a centralized dispatcher portal with real-time GPS locations and cashless ticketing that our passengers love."
                  </p>
                  <cite className="block text-[10px] font-bold uppercase tracking-wider text-white/40 mt-2 not-italic">
                    — Emmanuel Osei, Fleet Lead at STC Terminal
                  </cite>
                </blockquote>
              </div>

              {/* Check features */}
              <div className="grid grid-cols-2 gap-4 text-xs font-bold text-white/80 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-hop-green" /> Real-time Dispatch Control
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-hop-green" /> QR Ticket Driver Scanner
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-hop-green" /> Paystack Escrow Settlements
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-hop-green" /> Custom 2D Seat Mapper
                </div>
              </div>
            </div>

            {/* Right Column — Partnership Request Form */}
            <div className="lg:col-span-5 bg-white/85 backdrop-blur-3xl rounded-[24px] border border-white/50 p-6 sm:p-8 shadow-2xl">
              <h3 className="text-lg font-black text-hop-ink">Partner with hopOn</h3>
              <p className="text-xs text-hop-muted mt-1">Submit your fleet info to schedule a demo.</p>

              <form onSubmit={handleRegisterInterest} className="space-y-4 mt-6">
                <Input
                  label="Company Name"
                  placeholder="e.g. VIP Jeoun Logistics"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  icon={<Building2 className="w-4 h-4 text-hop-muted" />}
                  required
                />

                <Input
                  label="Contact Person"
                  placeholder="e.g. Isaac Ofori"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  icon={<Briefcase className="w-4 h-4 text-hop-muted" />}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    placeholder="e.g. 0244111222"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    icon={<Phone className="w-4 h-4 text-hop-muted" />}
                    required
                  />

                  <Input
                    label="Email Address"
                    placeholder="name@company.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={<Mail className="w-4 h-4 text-hop-muted" />}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-black text-hop-muted uppercase tracking-wider">Fleet Size</label>
                  <select
                    value={fleetSize}
                    onChange={(e) => setFleetSize(e.target.value)}
                    className="w-full bg-white border border-hop-border/40 rounded-xl px-4 py-3.5 text-xs text-hop-ink focus:outline-none focus:ring-2 focus:ring-hop-orange/20 cursor-pointer"
                  >
                    <option value="1-10">1 to 10 vehicles</option>
                    <option value="11-50">11 to 50 vehicles</option>
                    <option value="51-100">51 to 100 vehicles</option>
                    <option value="100+">More than 100 vehicles</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  loading={submitting}
                  className="w-full text-xs font-bold justify-center mt-2 py-4"
                >
                  Submit Partnership Request
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
