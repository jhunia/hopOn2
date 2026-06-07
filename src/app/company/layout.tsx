'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Bus,
  Map,
  Users,
  Compass,
  Ticket,
  LogOut,
  Menu,
  X,
  Building2,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth.store';

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isLoading } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Role guard — only COMPANY_ADMIN may access this portal
  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.replace('/auth/company');
      } else if (user.role !== 'COMPANY_ADMIN') {
        // Passenger or platform admin accidentally on company route
        router.replace('/');
      }
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || user.role !== 'COMPANY_ADMIN') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBFBFC]">
        <div className="w-8 h-8 rounded-full border-4 border-hop-orange border-t-transparent animate-spin" />
      </div>
    );
  }

  const menuItems = [
    { name: 'Dashboard', href: '/company/dashboard', icon: LayoutDashboard },
    { name: 'Buses & Fleet', href: '/company/buses', icon: Bus },
    { name: 'Routes Management', href: '/company/routes', icon: Map },
    { name: 'Trips Scheduler', href: '/company/trips', icon: Compass },
    { name: 'Drivers List', href: '/company/drivers', icon: Users },
    { name: 'Bookings list', href: '/company/bookings', icon: Ticket },
  ];

  const handleLogout = () => {
    logout();
    router.push('/auth/company');
  };

  return (
    <div className="min-h-screen bg-[#FBFBFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-neutral-200/80 sticky top-0 h-screen">
        {/* Header/Logo */}
        <div className="h-16 border-b border-neutral-100 flex items-center px-6 gap-2">
          <div className="w-8 h-8 rounded-lg bg-hop-dark flex items-center justify-center text-white">
            <Building2 className="w-4 h-4 text-hop-orange" />
          </div>
          <div>
            <span className="text-sm font-black text-hop-ink block leading-none">VIP Jeoun</span>
            <span className="text-[10px] font-bold text-hop-muted block mt-0.5 uppercase tracking-wider">Logistics Portal</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-hop-dark text-white shadow-sm'
                    : 'text-hop-muted hover:text-hop-ink hover:bg-neutral-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-hop-orange' : 'text-hop-muted'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-neutral-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-neutral-200/80 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30 sticky top-0">
          <div className="flex items-center gap-4">
            {/* Mobile toggle button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 text-hop-ink transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-sm font-bold text-hop-ink hidden md:block">VIP Jeoun Terminal Portal</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-hop-green animate-pulse" />
            <span className="text-[10px] font-bold text-hop-muted uppercase tracking-wider">Systems Connected</span>
            <div className="w-8 h-8 rounded-full bg-hop-orange/10 flex items-center justify-center font-black text-xs text-hop-orange ml-2">
              V
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />

            {/* Sidebar content */}
            <aside className="relative flex flex-col w-64 bg-white h-full max-w-xs animate-slide-right">
              <div className="h-16 border-b border-neutral-100 flex items-center px-6 justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-hop-dark flex items-center justify-center text-white">
                    <Building2 className="w-3.5 h-3.5 text-hop-orange" />
                  </div>
                  <span className="text-xs font-black text-hop-ink">VIP Portal</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-1 rounded-lg hover:bg-neutral-100 cursor-pointer">
                  <X className="w-4 h-4 text-hop-ink" />
                </button>
              </div>

              <nav className="flex-1 p-4 space-y-1">
                {menuItems.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-hop-dark text-white shadow-sm'
                          : 'text-hop-muted hover:text-hop-ink hover:bg-neutral-50'
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-hop-orange' : 'text-hop-muted'}`} />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-neutral-100">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* Content Wrapper */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
