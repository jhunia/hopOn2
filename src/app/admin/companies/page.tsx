'use client';

import React, { useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Building2, Search, Phone, Mail, MapPin, Calendar, Bus, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';
import type { TransportCompany, CompanyStatus } from '@/types';

interface CompanyRegistryItem extends TransportCompany {
  fleetSize: number;
  routesCount: number;
}

const initialCompanies: CompanyRegistryItem[] = [
  {
    id: 'co-1',
    name: 'VIP Jeoun Transport',
    contactPhone: '0244111222',
    contactEmail: 'ops@vipjeoun.gh.com',
    address: 'Circle VIP Terminal, Accra',
    status: 'APPROVED',
    adminId: 'usr-admin-1',
    createdAt: '2026-01-15T08:00:00Z',
    updatedAt: '2026-01-15T08:00:00Z',
    fleetSize: 18,
    routesCount: 6,
  },
  {
    id: 'co-2',
    name: 'Intercity STC Travel',
    contactPhone: '0200555666',
    contactEmail: 'info@stctravel.com.gh',
    address: 'Kaneshie Terminal, Accra',
    status: 'APPROVED',
    adminId: 'usr-admin-2',
    createdAt: '2026-02-10T09:30:00Z',
    updatedAt: '2026-02-10T09:30:00Z',
    fleetSize: 24,
    routesCount: 8,
  },
  {
    id: 'co-3',
    name: 'OA Travel & Tour',
    contactPhone: '0244123987',
    contactEmail: 'onboarding@oatravel.com',
    address: 'Circle Terminal, Accra',
    status: 'APPROVED',
    adminId: 'usr-admin-3',
    createdAt: '2026-05-26T12:00:00Z',
    updatedAt: '2026-05-26T12:00:00Z',
    fleetSize: 12,
    routesCount: 4,
  },
  {
    id: 'co-4',
    name: 'Imperial Express Ghana',
    contactPhone: '0555909090',
    contactEmail: 'admin@imperialexpress.com',
    address: 'Kejetia Bypass, Kumasi',
    status: 'SUSPENDED',
    adminId: 'usr-admin-4',
    createdAt: '2026-03-01T10:00:00Z',
    updatedAt: '2026-04-12T14:20:00Z',
    fleetSize: 8,
    routesCount: 3,
  },
];

export default function AdminCompaniesPage() {
  const [companies, setCompanies] = useState<CompanyRegistryItem[]>(initialCompanies);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<CompanyRegistryItem | null>(null);

  // Status updates
  const handleToggleStatus = (id: string, currentStatus: CompanyStatus) => {
    const nextStatus: CompanyStatus = currentStatus === 'APPROVED' ? 'SUSPENDED' : 'APPROVED';

    setCompanies((prev) =>
      prev.map((co) => {
        if (co.id === id) {
          const updated = { ...co, status: nextStatus };
          if (selectedCompany && selectedCompany.id === id) {
            setSelectedCompany(updated);
          }
          return updated;
        }
        return co;
      })
    );

    if (nextStatus === 'APPROVED') {
      toast.success('Transport company license has been restored/approved.');
    } else {
      toast.error('Transport company license has been suspended.');
    }
  };

  // Filter list
  const filteredCompanies = companies.filter((company) => {
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      return (
        company.name.toLowerCase().includes(query) ||
        company.contactPhone.includes(query) ||
        company.address.toLowerCase().includes(query)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-hop-ink tracking-tight">Fleet Operators</h1>
          <p className="text-xs text-hop-muted mt-1">
            Authorize transport companies, review fleet capacity and manage service access licenses
          </p>
        </div>
      </div>

      {/* Search Filter */}
      <div className="max-w-xs">
        <Input
          placeholder="Search by company name or phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={<Search className="w-4 h-4 text-hop-muted" />}
        />
      </div>

      {/* Companies Registry Table */}
      <Card padding="none" hover={false} className="border border-neutral-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FBFBFC] text-[10px] font-bold text-hop-muted uppercase tracking-wider border-b border-neutral-100">
                <th className="px-6 py-4">Company Name</th>
                <th className="px-6 py-4">Contact Phone</th>
                <th className="px-6 py-4">Contact Email</th>
                <th className="px-6 py-4">Base Operations</th>
                <th className="px-6 py-4 text-center">Fleet Capacity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs font-semibold text-hop-muted">
              {filteredCompanies.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center font-bold text-hop-muted">
                    No companies registered matching search query.
                  </td>
                </tr>
              ) : (
                filteredCompanies.map((co) => (
                  <tr key={co.id} className="hover:bg-neutral-50/50">
                    <td className="px-6 py-4 font-bold text-hop-ink flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-hop-orange/10 flex items-center justify-center text-[10px] text-hop-orange font-black">
                        {co.name[0]}
                      </div>
                      <button
                        onClick={() => setSelectedCompany(co)}
                        className="hover:underline text-left cursor-pointer"
                      >
                        {co.name}
                      </button>
                    </td>
                    <td className="px-6 py-4 font-mono">{co.contactPhone}</td>
                    <td className="px-6 py-4 font-mono">{co.contactEmail}</td>
                    <td className="px-6 py-4">{co.address}</td>
                    <td className="px-6 py-4 text-center font-bold text-hop-ink">
                      {co.fleetSize} Buses / {co.routesCount} Routes
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={co.status === 'APPROVED' ? 'success' : 'error'}
                        size="sm"
                        dot={co.status === 'APPROVED'}
                      >
                        {co.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <button
                          onClick={() => setSelectedCompany(co)}
                          className="text-xs font-bold text-hop-orange hover:underline cursor-pointer"
                        >
                          Details
                        </button>
                        <span className="text-neutral-300">|</span>
                        <button
                          onClick={() => handleToggleStatus(co.id, co.status)}
                          className={`text-xs font-bold transition-colors cursor-pointer ${
                            co.status === 'APPROVED'
                              ? 'text-red-600 hover:text-red-800'
                              : 'text-hop-green hover:text-hop-green-mid'
                          }`}
                        >
                          {co.status === 'APPROVED' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Details Modal */}
      {selectedCompany && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedCompany(null)}
          title={selectedCompany.name}
          size="md"
        >
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
              <span className="text-xs font-bold text-hop-muted">Company profile details</span>
              <Badge
                variant={selectedCompany.status === 'APPROVED' ? 'success' : 'error'}
                size="md"
                dot={selectedCompany.status === 'APPROVED'}
              >
                {selectedCompany.status}
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-xs font-semibold">
                <MapPin className="w-4 h-4 text-hop-orange mt-0.5" />
                <div>
                  <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Address</span>
                  <p className="text-hop-ink mt-0.5">{selectedCompany.address}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 text-xs font-semibold">
                  <Phone className="w-4 h-4 text-hop-muted mt-0.5" />
                  <div>
                    <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Phone Contact</span>
                    <p className="text-hop-ink font-mono mt-0.5">{selectedCompany.contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs font-semibold">
                  <Mail className="w-4 h-4 text-hop-muted mt-0.5" />
                  <div>
                    <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Email Address</span>
                    <p className="text-hop-ink font-mono mt-0.5 truncate">{selectedCompany.contactEmail}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-neutral-100 pt-4">
                <div className="flex items-start gap-3 text-xs font-semibold">
                  <Calendar className="w-4 h-4 text-neutral-400 mt-0.5" />
                  <div>
                    <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Onboard Date</span>
                    <p className="text-hop-ink mt-0.5">{formatDate(selectedCompany.createdAt, 'MMMM d, yyyy')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs font-semibold">
                  <Bus className="w-4 h-4 text-hop-green mt-0.5" />
                  <div>
                    <span className="text-[9px] font-black text-hop-muted uppercase tracking-wider block">Fleet Scope</span>
                    <p className="text-hop-ink mt-0.5">
                      {selectedCompany.fleetSize} vehicles scheduled ({selectedCompany.routesCount} corridors)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {selectedCompany.status === 'SUSPENDED' && (
              <div className="bg-red-50 border border-red-200 p-3 rounded-lg flex items-start gap-2.5 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p>
                  This operator is suspended. Access to passenger bookings, trip schedule publishing and ticketing channels is blocked.
                </p>
              </div>
            )}

            <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100">
              <Button
                onClick={() => handleToggleStatus(selectedCompany.id, selectedCompany.status)}
                className={`w-full justify-center ${
                  selectedCompany.status === 'APPROVED'
                    ? 'bg-red-600 hover:bg-red-700 border-none'
                    : 'bg-hop-green hover:bg-hop-green-mid border-none'
                }`}
                variant="primary"
              >
                {selectedCompany.status === 'APPROVED' ? 'Suspend Operator License' : 'Activate Operator License'}
              </Button>
              <button
                onClick={() => setSelectedCompany(null)}
                className="w-full py-3 border border-neutral-200 text-xs font-bold text-hop-ink hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Close Profile
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
