'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import {
  Users,
  Building2,
  Compass,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { formatGHS, formatDate } from '@/lib/utils';

// Mock stats
const mockStats = [
  { label: 'Total Passengers', value: '1,420', change: '+12%', desc: 'registered accounts', icon: Users, color: 'text-hop-orange bg-hop-orange-light' },
  { label: 'Transport Providers', value: '5 Approved', change: '2 pending', desc: 'fleet operators', icon: Building2, color: 'text-blue-600 bg-blue-50' },
  { label: 'Active Trips', value: '14 Live', change: '8 boarding', desc: 'en-route currently', icon: Compass, color: 'text-hop-green bg-hop-green-light' },
  { label: 'Platform Fees', value: 'GHS 9,840.00', change: '+18.5%', desc: 'this month net', icon: DollarSign, color: 'text-hop-amber bg-amber-50' },
];

// Mock pending companies
interface PendingCompany {
  id: string;
  name: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  requestedAt: string;
}

const initialPendingCompanies: PendingCompany[] = [
  {
    id: 'co-pending-1',
    name: 'OA Travel & Tour',
    contactPhone: '0244123987',
    contactEmail: 'onboarding@oatravel.com',
    address: 'Circle Terminal, Accra',
    requestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'co-pending-2',
    name: 'Imperial Express Ghana',
    contactPhone: '0200987654',
    contactEmail: 'ops@imperialexpress.gh',
    address: 'Adum, Kumasi',
    requestedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Mock recent bookings
const mockRecentBookings = [
  { id: 'bk-10', name: 'John Mahama', phone: '0244555666', company: 'VIP Jeoun', route: 'Accra → Kumasi', fare: 80, fee: 5, status: 'CONFIRMED', time: '12 mins ago' },
  { id: 'bk-09', name: 'Ama Konadu', phone: '0200888999', company: 'VIP Jeoun', route: 'Accra → Nkawkaw', fare: 55, fee: 5, status: 'BOARDED', time: '42 mins ago' },
  { id: 'bk-08', name: 'Ebenezer Addo', phone: '0555777888', company: 'Intercity STC', route: 'Accra → Takoradi', fare: 90, fee: 6, status: 'COMPLETED', time: '1.5 hours ago' },
  { id: 'bk-07', name: 'Dr. Mahamudu', phone: '0244111333', company: 'OA Travel', route: 'Accra → Tamale', fare: 120, fee: 8, status: 'CANCELLED', time: '3 hours ago' },
];

export default function AdminDashboardPage() {
  const [pendingCompanies, setPendingCompanies] = useState<PendingCompany[]>(initialPendingCompanies);

  const handleApproveCompany = (id: string, name: string) => {
    setPendingCompanies((prev) => prev.filter((co) => co.id !== id));
    toast.success(`${name} has been approved and welcomed to the platform!`);
  };

  const handleRejectCompany = (id: string, name: string) => {
    setPendingCompanies((prev) => prev.filter((co) => co.id !== id));
    toast.error(`Application for ${name} has been rejected.`);
  };

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Platform Overview</h1>
          <p className="text-xs text-hop-muted mt-1">
            Real-time analytics, company onboarding queue and platform-wide bookings ledger
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-white border border-neutral-200/80 px-3 py-1.5 rounded-lg shadow-sm font-semibold text-hop-muted">
          <Clock className="w-4 h-4 text-hop-orange" />
          <span>System Status: 100% Operational</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} hover={true} className="border border-neutral-200/80 relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-black text-hop-muted uppercase tracking-wider block">
                    {stat.label}
                  </span>
                  <span className="text-xl font-black text-hop-ink block mt-1.5">{stat.value}</span>
                </div>
                <div className={`p-2.5 rounded-xl ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-4 text-[10px] font-bold">
                <span className="text-hop-green flex items-center gap-0.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {stat.change}
                </span>
                <span className="text-hop-muted">{stat.desc}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Two Column Layout: Approvals Queue + Recent Bookings */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Approvals Queue */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4 text-hop-orange" />
              Onboarding Queue
            </h3>
            <Badge variant="warning" size="sm">
              {pendingCompanies.length} pending
            </Badge>
          </div>

          <div className="space-y-4">
            {pendingCompanies.length === 0 ? (
              <Card padding="md" className="border border-neutral-200/80 text-center py-8">
                <CheckCircle className="w-8 h-8 text-hop-green mx-auto mb-2" />
                <p className="text-xs font-bold text-hop-ink">All Clear!</p>
                <p className="text-[10px] text-hop-muted mt-0.5">No pending transport operators to approve.</p>
              </Card>
            ) : (
              pendingCompanies.map((co) => (
                <Card key={co.id} padding="md" className="border border-neutral-200/80 space-y-3 relative">
                  <div>
                    <h4 className="text-xs font-black text-hop-ink">{co.name}</h4>
                    <p className="text-[10px] text-hop-muted font-bold mt-0.5">{co.address}</p>
                    <p className="text-[9px] text-neutral-400 mt-1 font-mono">
                      Applied: {formatDate(co.requestedAt, 'MMM d, yyyy')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-hop-muted bg-neutral-50 p-2 rounded-lg font-mono">
                    <div>
                      <span className="block text-[8px] font-black text-neutral-400 uppercase">Phone</span>
                      {co.contactPhone}
                    </div>
                    <div>
                      <span className="block text-[8px] font-black text-neutral-400 uppercase">Email</span>
                      <span className="truncate block">{co.contactEmail}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-1.5">
                    <Button
                      size="sm"
                      className="flex-1 justify-center bg-hop-green hover:bg-hop-green-mid border-none"
                      onClick={() => handleApproveCompany(co.id, co.name)}
                    >
                      Approve
                    </Button>
                    <button
                      onClick={() => handleRejectCompany(co.id, co.name)}
                      className="flex-1 py-2 text-xs font-bold text-red-600 border border-red-200 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Decline
                    </button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Recent Platform Bookings */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4 text-hop-orange" />
              Recent Platform Ticket Sales
            </h3>
            <a
              href="/admin/bookings"
              className="text-xs font-black text-hop-orange hover:underline flex items-center gap-1 cursor-pointer"
            >
              View Full Ledger <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                    <th className="px-6 py-4">Passenger / Ticket</th>
                    <th className="px-6 py-4">Operator & Route</th>
                    <th className="px-6 py-4">Financials</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
                  {mockRecentBookings.map((bk) => (
                    <tr key={bk.id} className="hover:bg-neutral-50/50">
                      <td className="px-6 py-4">
                        <div className="text-hop-ink font-bold">{bk.name}</div>
                        <div className="text-[9px] text-hop-muted font-mono">{bk.phone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-hop-ink font-bold">{bk.company}</div>
                        <div className="text-[10px] text-hop-muted mt-0.5">{bk.route}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-hop-green font-bold">{formatGHS(bk.fare)}</div>
                        <div className="text-[9px] text-neutral-400 mt-0.5">Platform fee: {formatGHS(bk.fee)}</div>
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
                      <td className="px-6 py-4 font-mono text-neutral-500">{bk.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
