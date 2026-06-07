import { create } from 'zustand';
import type { Trip } from '@/types';

interface TripState {
  searchResults: Trip[];
  isSearching: boolean;
  searchParams: {
    origin: string;
    destination: string;
    date: string;
  };
  setSearchResults: (trips: Trip[]) => void;
  setIsSearching: (v: boolean) => void;
  setSearchParams: (params: { origin: string; destination: string; date: string }) => void;
}

export const useTripStore = create<TripState>((set) => ({
  searchResults: [],
  isSearching: false,
  searchParams: { origin: '', destination: '', date: '' },

  setSearchResults: (trips) => set({ searchResults: trips }),
  setIsSearching: (v) => set({ isSearching: v }),
  setSearchParams: (params) => set({ searchParams: params }),
}));
