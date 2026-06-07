'use client';

import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import {
  TrendingUp,
  DollarSign,
  Ticket,
  Percent,
  Calendar,
  Filter,
  ArrowUpRight,
  Phone,
  CreditCard,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { formatGHS } from '@/lib/utils';

// Mock analytics cards
const mockStats = [
  { label: 'Total Volume Sales', value: 'GHS 45,230.00', change: '+14.2%', desc: 'past 30 days', icon: DollarSign, trend: 'up' },
  { label: 'Platform Net Fees', value: 'GHS 9,840.00', change: '+18.5%', desc: 'past 30 days', icon: TrendingUp, trend: 'up' },
  { label: 'Total Tickets Sold', value: '1,420 Passes', change: '+12.4%', desc: 'past 30 days', icon: Ticket, trend: 'up' },
  { label: 'Booking Conv. Rate', value: '88.4%', change: '+1.2%', desc: 'payment success', icon: Percent, trend: 'up' },
];

// Recharts daily bookings data
const dailyBookingsData = [
  { day: 'May 20', bookings: 38, revenue: 3100 },
  { day: 'May 21', bookings: 45, revenue: 3600 },
  { day: 'May 22', bookings: 42, revenue: 3360 },
  { day: 'May 23', bookings: 58, revenue: 4640 },
  { day: 'May 24', bookings: 66, revenue: 5280 },
  { day: 'May 25', bookings: 78, revenue: 6240 },
  { day: 'May 26', bookings: 72, revenue: 5760 },
];

// Recharts route performance
const routePerformanceData = [
  { name: 'Accra-Kumasi', revenue: 18400, bookings: 230 },
  { name: 'Accra-Tamale', revenue: 14400, bookings: 120 },
  { name: 'Accra-Takoradi', revenue: 8100, bookings: 90 },
  { name: 'Accra-Cape Coast', revenue: 4330, bookings: 65 },
];

// Mock payment status pie chart
const statusBreakdown = [
  { name: 'Completed', value: 880, color: '#2D6A4F' },
  { name: 'Active/Confirmed', value: 340, color: '#40916C' },
  { name: 'Boarded', value: 120, color: '#3b82f6' },
  { name: 'Cancelled', value: 80, color: '#ef4444' },
];

// Mock payment methods progress bars
const paymentChannels = [
  { name: 'MTN Mobile Money', percentage: 72, count: 1022, revenue: 32565 },
  { name: 'Visa & MasterCard', percentage: 18, count: 256, revenue: 8141 },
  { name: 'Telecel Cash', percentage: 7, count: 99, revenue: 3166 },
  { name: 'AT Money', percentage: 3, count: 43, revenue: 1358 },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Revenue Analytics</h1>
          <p className="text-xs text-hop-muted mt-1">
            Analyze platform-wide transaction volume, route performance and channel breakdowns
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button size="sm" variant="outline" icon={<Calendar className="w-4 h-4" />}>
            Last 30 Days
          </Button>
          <Button size="sm" variant="outline" icon={<Filter className="w-4 h-4" />}>
            Filter Operators
          </Button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Card key={idx} hover={false} className="border border-neutral-200/80">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black text-hop-muted uppercase tracking-wider block">
                    {stat.label}
                  </span>
                  <span className="text-xl font-black text-hop-ink block mt-1.5">{stat.value}</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-hop-ink">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-4 text-[10px] font-bold">
                <span className="text-hop-green">
                  {stat.change}
                </span>
                <span className="text-hop-muted">{stat.desc}</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Line & Bar Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Ticket Volume (Line chart) */}
        <Card padding="md" className="border border-neutral-200/80 space-y-4">
          <div>
            <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider">Daily Booking Volume</h3>
            <p className="text-[10px] text-hop-muted mt-0.5">Platform tickets booked day-by-day</p>
          </div>
          <div className="h-64 text-xs font-bold font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyBookingsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8D8C0/40" />
                <XAxis dataKey="day" stroke="#8C7055" fontSize={10} tickLine={false} />
                <YAxis stroke="#8C7055" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: '#FFFFFF',
                    border: '1px solid #E8D8C0',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#C84B11"
                  strokeWidth={2.5}
                  dot={{ r: 4, strokeWidth: 1.5, fill: '#FFFFFF' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Route Revenue (Bar chart) */}
        <Card padding="md" className="border border-neutral-200/80 space-y-4">
          <div>
            <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider">Revenue by corridor</h3>
            <p className="text-[10px] text-hop-muted mt-0.5">Gross ticket sales by operating corridor</p>
          </div>
          <div className="h-64 text-xs font-bold font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routePerformanceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8D8C0/40" />
                <XAxis dataKey="name" stroke="#8C7055" fontSize={10} tickLine={false} />
                <YAxis stroke="#8C7055" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: '#FFFFFF',
                    border: '1px solid #E8D8C0',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                  }}
                  formatter={(val) => [`GHS ${Number(val).toLocaleString()}`, 'Revenue']}
                />
                <Bar dataKey="revenue" fill="#1C1208" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Doughnut Chart & Progress Bars Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Booking status pie */}
        <Card padding="md" className="border border-neutral-200/80 lg:col-span-1 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider">Ticket Status Share</h3>
            <p className="text-[10px] text-hop-muted mt-0.5">Distribution of platform reservations</p>
          </div>
          <div className="h-44 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {statusBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="text-2xl font-black text-hop-ink block leading-none">1,420</span>
              <span className="text-[9px] font-bold text-hop-muted uppercase tracking-wider block mt-1">
                Total Tickets
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-hop-muted">
            {statusBreakdown.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name} ({Math.round((item.value / 1420) * 100)}%)</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Payment Channel Breakdown */}
        <Card padding="md" className="border border-neutral-200/80 lg:col-span-2 space-y-4">
          <div>
            <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider">Payment Channels</h3>
            <p className="text-[10px] text-hop-muted mt-0.5">Popular billing methods used during checkout</p>
          </div>
          <div className="space-y-4 pt-2">
            {paymentChannels.map((channel, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-hop-ink flex items-center gap-1.5">
                    {channel.name.includes('Money') || channel.name.includes('Cash') ? (
                      <Phone className="w-3.5 h-3.5 text-hop-orange" />
                    ) : (
                      <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                    )}
                    {channel.name}
                  </span>
                  <span className="text-hop-muted font-mono">
                    GHS {channel.revenue.toLocaleString()} ({channel.percentage}%)
                  </span>
                </div>
                {/* Custom flat progress bar */}
                <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      channel.name.includes('Money') || channel.name.includes('Cash')
                        ? 'bg-hop-orange'
                        : 'bg-blue-600'
                    }`}
                    style={{ width: `${channel.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Corridor Performance Details Table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100">
          <h3 className="text-xs font-black text-hop-ink uppercase tracking-wider">Corridor Ledger</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Corridor Route</th>
                <th className="px-6 py-4 text-center">Buses Dispatched</th>
                <th className="px-6 py-4 text-center">Seats Filled</th>
                <th className="px-6 py-4 text-center">Average Ticket Price</th>
                <th className="px-6 py-4 text-right">Gross Bookings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {routePerformanceData.map((route, idx) => (
                <tr key={idx} className="hover:bg-neutral-50/50">
                  <td className="px-6 py-4 font-bold text-hop-ink">{route.name} Corridor</td>
                  <td className="px-6 py-4 text-center">18 Dispatches</td>
                  <td className="px-6 py-4 text-center font-mono">{route.bookings} seats</td>
                  <td className="px-6 py-4 text-center font-mono">
                    {formatGHS(route.revenue / route.bookings)}
                  </td>
                  <td className="px-6 py-4 text-right font-black text-hop-green">
                    {formatGHS(route.revenue)}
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
