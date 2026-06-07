'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import { Search, User, ShieldCheck, Hammer, HelpCircle, Phone, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';
import type { User as UserType, Role } from '@/types';

const initialUsers: UserType[] = [
  {
    id: 'usr-1',
    name: 'Kwame Asante',
    phone: '0244111333',
    email: 'kwame.asante@gmail.com',
    role: 'PASSENGER',
    isVerified: true,
    isSuspended: false,
    createdAt: '2026-04-10T11:00:00Z',
    updatedAt: '2026-04-10T11:00:00Z',
  },
  {
    id: 'usr-2',
    name: 'Kofi Mensah',
    phone: '0244111222',
    email: 'kofi.m@vipjeoun.gh.com',
    role: 'DRIVER',
    isVerified: true,
    isSuspended: false,
    createdAt: '2026-01-15T08:30:00Z',
    updatedAt: '2026-01-15T08:30:00Z',
  },
  {
    id: 'usr-3',
    name: 'VIP Admin Portal',
    phone: '0244555888',
    email: 'admin@vipjeoun.gh.com',
    role: 'COMPANY_ADMIN',
    isVerified: true,
    isSuspended: false,
    createdAt: '2026-01-14T10:00:00Z',
    updatedAt: '2026-01-14T10:00:00Z',
  },
  {
    id: 'usr-4',
    name: 'Yaw Boateng',
    phone: '0555909012',
    email: 'yaw.boateng@outlook.com',
    role: 'PASSENGER',
    isVerified: true,
    isSuspended: true,
    createdAt: '2026-03-20T14:40:00Z',
    updatedAt: '2026-05-10T11:20:00Z',
  },
  {
    id: 'usr-5',
    name: 'Chief Admin Yaw',
    phone: '0200000001',
    email: 'admin@hopon.gh',
    role: 'PLATFORM_ADMIN',
    isVerified: true,
    isSuspended: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'usr-6',
    name: 'Emmanuel Osei',
    phone: '0200333444',
    email: 'emma.osei@gmail.com',
    role: 'DRIVER',
    isVerified: true,
    isSuspended: false,
    createdAt: '2026-02-12T16:00:00Z',
    updatedAt: '2026-02-12T16:00:00Z',
  },
];

type FilterRole = 'ALL' | Role;

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserType[]>(initialUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<FilterRole>('ALL');

  const handleToggleSuspension = (id: string, name: string, currentlySuspended: boolean) => {
    // Platform admin safety guard: cannot suspend self
    const target = users.find((u) => u.id === id);
    if (target?.role === 'PLATFORM_ADMIN') {
      toast.error('Security Protocol: Cannot suspend a Platform Admin.');
      return;
    }

    setUsers((prev) =>
      prev.map((usr) => (usr.id === id ? { ...usr, isSuspended: !currentlySuspended } : usr))
    );

    if (currentlySuspended) {
      toast.success(`Account suspension lifted for ${name}.`);
    } else {
      toast.error(`Account suspended for ${name}. Access revoked.`);
    }
  };

  // Filter lists
  const filteredUsers = users.filter((usr) => {
    // Role filter
    if (roleFilter !== 'ALL' && usr.role !== roleFilter) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      return (
        usr.name.toLowerCase().includes(query) ||
        usr.phone.includes(query) ||
        (usr.email && usr.email.toLowerCase().includes(query))
      );
    }

    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">User Accounts</h1>
          <p className="text-xs text-hop-muted mt-1">
            Monitor registered platform members, filter by roles and configure security suspension states
          </p>
        </div>
      </div>

      {/* Filters and search panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Role tabs */}
        <div className="flex bg-[#f3f3f3] p-1 rounded-xl w-fit overflow-x-auto">
          {(['ALL', 'PASSENGER', 'DRIVER', 'COMPANY_ADMIN', 'PLATFORM_ADMIN'] as FilterRole[]).map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                roleFilter === role
                  ? 'bg-white text-hop-ink shadow-sm'
                  : 'text-hop-muted hover:text-hop-ink'
              }`}
            >
              {role === 'ALL' && 'All Accounts'}
              {role === 'PASSENGER' && 'Passengers'}
              {role === 'DRIVER' && 'Drivers'}
              {role === 'COMPANY_ADMIN' && 'Operators'}
              {role === 'PLATFORM_ADMIN' && 'Admins'}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="w-full md:max-w-xs">
          <Input
            placeholder="Search by name, phone or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4 text-hop-muted" />}
          />
        </div>
      </div>

      {/* User Directory Table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Account Member</th>
                <th className="px-6 py-4">Phone Contact</th>
                <th className="px-6 py-4">Email Address</th>
                <th className="px-6 py-4">Role Badge</th>
                <th className="px-6 py-4">Registration Date</th>
                <th className="px-6 py-4">Account Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center font-bold text-hop-muted">
                    No matching user accounts found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((usr) => (
                  <tr key={usr.id} className="hover:bg-neutral-50/50">
                    <td className="px-6 py-4 font-bold text-hop-ink flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-hop-dark/5 flex items-center justify-center text-hop-ink">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      {usr.name}
                    </td>
                    <td className="px-6 py-4 font-mono">{usr.phone}</td>
                    <td className="px-6 py-4 font-mono">{usr.email || '-'}</td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          usr.role === 'PLATFORM_ADMIN'
                            ? 'error'
                            : usr.role === 'COMPANY_ADMIN'
                            ? 'warning'
                            : usr.role === 'DRIVER'
                            ? 'info'
                            : 'neutral'
                        }
                        size="sm"
                      >
                        {usr.role.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 font-mono text-neutral-500">
                      {formatDate(usr.createdAt, 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={usr.isSuspended ? 'error' : 'success'}
                        size="sm"
                        dot={!usr.isSuspended}
                      >
                        {usr.isSuspended ? 'Suspended' : 'Active'}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {usr.role !== 'PLATFORM_ADMIN' ? (
                        <button
                          onClick={() => handleToggleSuspension(usr.id, usr.name, usr.isSuspended)}
                          className={`text-xs font-bold transition-colors cursor-pointer ${
                            usr.isSuspended
                              ? 'text-hop-green hover:text-hop-green-mid'
                              : 'text-red-600 hover:text-red-800'
                          }`}
                        >
                          {usr.isSuspended ? 'Unsuspend' : 'Suspend'}
                        </button>
                      ) : (
                        <span className="text-[10px] text-neutral-300 font-bold uppercase select-none">
                          System Protected
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
