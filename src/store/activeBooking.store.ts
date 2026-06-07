import { create } from 'zustand';
import type { Booking } from '@/types';

interface ActiveBookingState {
  activeBooking: Booking | null;
  setActiveBooking: (booking: Booking) => void;
  clearActiveBooking: () => void;
  hydrate: () => void;
}

const STORAGE_KEY = 'hopOn_activeBooking';

export const useActiveBookingStore = create<ActiveBookingState>((set) => ({
  activeBooking: null,

  setActiveBooking: (booking) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {}
    set({ activeBooking: booking });
  },

  clearActiveBooking: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    set({ activeBooking: null });
  },

  hydrate: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const booking: Booking = JSON.parse(stored);
        // Only hydrate if trip is still upcoming/active
        const isStillActive =
          booking.status === 'CONFIRMED' ||
          booking.status === 'BOARDED' ||
          booking.status === 'PENDING';
        if (isStillActive) {
          set({ activeBooking: booking });
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch {}
  },
}));

// Auto-hydrate on client
if (typeof window !== 'undefined') {
  useActiveBookingStore.getState().hydrate();
}
