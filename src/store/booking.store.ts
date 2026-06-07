import { create } from 'zustand';
import type { Trip, RouteStop, TripSeat, FareEstimate, SeatLock } from '@/types';

interface BookingState {
  selectedTrip: Trip | null;
  /** Array of selected seat IDs (multi-seat booking) */
  selectedSeatIds: string[];
  /** Number of passengers / seats to book */
  passengerCount: number;
  boardingStop: RouteStop | null;
  dropoffStop: RouteStop | null;
  fareEstimate: FareEstimate | null;
  seatLock: SeatLock | null;
  tripSeats: TripSeat[];

  setSelectedTrip: (trip: Trip | null) => void;
  /** Toggle a seat in/out of the selection (respects passengerCount cap) */
  toggleSeatId: (seatId: string) => void;
  setSelectedSeatIds: (seatIds: string[]) => void;
  setPassengerCount: (count: number) => void;
  setBoardingStop: (stop: RouteStop | null) => void;
  setDropoffStop: (stop: RouteStop | null) => void;
  setFareEstimate: (estimate: FareEstimate | null) => void;
  setSeatLock: (lock: SeatLock | null) => void;
  setTripSeats: (seats: TripSeat[]) => void;
  reset: () => void;

  // ── Backward-compat helper (single-seat callers) ──────────────
  /** @deprecated Use toggleSeatId or setSelectedSeatIds */
  setSelectedSeatId: (seatId: string | null) => void;
  /** Returns first selected ID for backward-compat displays */
  selectedSeatId: string | null;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  selectedTrip: null,
  selectedSeatIds: [],
  passengerCount: 1,
  boardingStop: null,
  dropoffStop: null,
  fareEstimate: null,
  seatLock: null,
  tripSeats: [],

  // Derived compat getter (computed on access via store)
  get selectedSeatId() {
    return get().selectedSeatIds[0] ?? null;
  },

  setSelectedTrip: (trip) => set({ selectedTrip: trip }),

  toggleSeatId: (seatId) => {
    const { selectedSeatIds, passengerCount } = get();
    if (selectedSeatIds.includes(seatId)) {
      // Deselect
      set({ selectedSeatIds: selectedSeatIds.filter((id) => id !== seatId) });
    } else if (selectedSeatIds.length < passengerCount) {
      // Select if under cap
      set({ selectedSeatIds: [...selectedSeatIds, seatId] });
    }
    // else: silently ignore (cap reached)
  },

  setSelectedSeatIds: (seatIds) => set({ selectedSeatIds: seatIds }),

  setPassengerCount: (count) =>
    set({ passengerCount: count, selectedSeatIds: [] }), // clear selections on count change

  setBoardingStop: (stop) => set({ boardingStop: stop }),
  setDropoffStop: (stop) => set({ dropoffStop: stop }),
  setFareEstimate: (estimate) => set({ fareEstimate: estimate }),
  setSeatLock: (lock) => set({ seatLock: lock }),
  setTripSeats: (seats) => set({ tripSeats: seats }),

  // Compat: treat single-seat set as replacing index 0
  setSelectedSeatId: (seatId) =>
    set({ selectedSeatIds: seatId ? [seatId] : [] }),

  reset: () =>
    set({
      selectedTrip: null,
      selectedSeatIds: [],
      passengerCount: 1,
      boardingStop: null,
      dropoffStop: null,
      fareEstimate: null,
      seatLock: null,
      tripSeats: [],
    }),
}));
