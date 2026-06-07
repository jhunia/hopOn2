'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth.store';
import {
  LayoutDashboard,
  Bus,
  MapPin,
  Users,
  Ticket,
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react';

interface SidebarProps {
  role: 'COMPANY_ADMIN' | 'PLATFORM_ADMIN';
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export default function Sidebar({ role, collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const companyMenuItems = [
    { label: 'Dashboard', href: '/company/dashboard', icon: LayoutDashboard },
    { label: 'Trips', href: '/company/trips', icon: Ticket },
    { label: 'Fleet Management', href: '/company/buses', icon: Bus },
    { label: 'Routes', href: '/company/routes', icon: MapPin },
    { label: 'Drivers', href: '/company/drivers', icon: Users },
  ];

  const adminMenuItems = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Companies', href: '/admin/companies', icon: Shield },
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { label: 'Trips & Bookings', href: '/admin/trips', icon: Ticket },
  ];

  const menuItems = role === 'PLATFORM_ADMIN' ? adminMenuItems : companyMenuItems;

  return (
    <aside
      className={cn(
        'fixed top-0 left-0 bottom-0 z-40 bg-white border-r border-hop-border/40 flex flex-col justify-between transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      {/* Top Header */}
      <div>
        <div className="h-16 lg:h-20 flex items-center justify-between px-4 border-b border-hop-border/30">
          <Link href="/" className="flex items-center gap-2 overflow-hidden">
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 rounded-xl bg-hop-orange flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 17h1l1-5h14l1 5h1a1 1 0 011 1v1a1 1 0 01-1 1H2a1 1 0 01-1-1v-1a1 1 0 011-1z" fill="white" opacity="0.9" />
                  <rect x="4" y="7" width="16" height="5" rx="2" fill="white" />
                  <circle cx="7" cy="20" r="1.5" fill="white" />
                  <circle cx="17" cy="20" r="1.5" fill="white" />
                </svg>
              </div>
            </div>
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight text-hop-ink">
                hop<span className="text-hop-orange">On</span>
              </span>
            )}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg border border-hop-border/40 hover:bg-hop-orange-light text-hop-muted hover:text-hop-orange transition-colors cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group',
                  isActive
                    ? 'bg-hop-orange text-white'
                    : 'text-hop-muted hover:bg-hop-orange-light hover:text-hop-orange'
                )}
              >
                <Icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-white' : 'text-hop-muted group-hover:text-hop-orange')} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-hop-border/30">
        {!collapsed && user && (
          <div className="mb-4 bg-hop-bg rounded-xl p-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-hop-orange/10 flex items-center justify-center font-bold text-hop-orange">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-hop-ink truncate">{user.name}</p>
              <p className="text-[10px] font-semibold text-hop-muted uppercase tracking-wider">{role.replace('_', ' ')}</p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer'
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </aside>
  );
}
