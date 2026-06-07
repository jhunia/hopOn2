/**
 * busLayouts.ts — Authentic Ghana bus seat configurations (2026)
 *
 * Operators & models covered:
 *  - VIP Jeoun      : Yutong ZK6127H  (2+2, 49 seats)
 *  - STC            : Scania K410 EB  (2+2, 56 seats)
 *  - VVIP           : Mercedes Travego (2+1 premium, 33 seats)
 *  - OA Travel      : Yutong ZK6122H  (2+2, 44 seats)
 *  - Neoplan        : Neoplan Tourliner (2+2, 52 seats)
 *  - 2M Express     : Toyota HiAce 300 Series (2+1 minivan, 14 seats)
 *
 * Seat numbering convention (coaches):
 *   Standard 2+2: Row 1 → seats 1A(win), 1B(aisle) | aisle | 1C(aisle), 1D(win)
 *   Premium 2+1:  Row 1 → seats 1A(win), 1B(aisle) | aisle | 1C(win)
 *   Back bench (5-across): BK1, BK2, BK3, BK4, BK5
 *
 * 2026 Fares (GHS) — effective April 2026 per GPRTU/operator announcements:
 *   Accra–Kumasi:   VIP GHS 150 exec / 120 standard | STC GHS 120 | VVIP GHS 160
 *   Accra–Tamale:   VIP GHS 360 exec / 290 standard | STC GHS 240
 *   Accra–Takoradi: VIP GHS 130 exec / 105 standard | STC GHS 105
 *   Kumasi–Cape C:  VIP GHS 100 / STC GHS 90
 *   Accra–Ho:       VIP GHS 100 / STC GHS 90
 *   Tamale–Bolga:   GHS 90–110
 *   2M Express:     Accra–Kumasi GHS 120 | Accra–Takoradi GHS 110
 */

import type { TripSeat } from '@/types';

export type BusLayoutType =
  | 'vip_yutong_49'
  | 'stc_scania_56'
  | 'vvip_mercedes_33'
  | 'oa_yutong_44'
  | 'neoplan_52'
  | '2m_hiace_14';

export interface BusConfig {
  layoutType: BusLayoutType;
  model: string;
  operator: string;
  totalSeats: number;
  /** Number of regular rows (excluding back bench) */
  mainRows: number;
  /** Column config: 'two_plus_two' | 'two_plus_one' */
  colConfig: 'two_plus_two' | 'two_plus_one';
  /** Does it have a 5-seat back bench? */
  hasBackBench: boolean;
  /** Is it a minivan? (affects render) */
  isMinivan: boolean;
}

export const BUS_CONFIGS: Record<BusLayoutType, BusConfig> = {
  vip_yutong_49: {
    layoutType: 'vip_yutong_49',
    model: 'Yutong ZK6127H',
    operator: 'VIP Jeoun',
    totalSeats: 49,
    mainRows: 11,      // 11 × 4 = 44 + 5 back bench = 49
    colConfig: 'two_plus_two',
    hasBackBench: true,
    isMinivan: false,
  },
  stc_scania_56: {
    layoutType: 'stc_scania_56',
    model: 'Scania K410 EB',
    operator: 'STC',
    totalSeats: 56,
    mainRows: 13,      // 13 × 4 = 52 + 4-seat back row = 56
    colConfig: 'two_plus_two',
    hasBackBench: false, // STC uses a flat back row of 4
    isMinivan: false,
  },
  vvip_mercedes_33: {
    layoutType: 'vvip_mercedes_33',
    model: 'Mercedes-Benz Travego',
    operator: 'VVIP',
    totalSeats: 33,
    mainRows: 11,      // 11 × 3 = 33
    colConfig: 'two_plus_one',
    hasBackBench: false,
    isMinivan: false,
  },
  oa_yutong_44: {
    layoutType: 'oa_yutong_44',
    model: 'Yutong ZK6122H',
    operator: 'OA Travel',
    totalSeats: 44,
    mainRows: 10,      // 10 × 4 = 40 + 4 back = 44
    colConfig: 'two_plus_two',
    hasBackBench: false,
    isMinivan: false,
  },
  neoplan_52: {
    layoutType: 'neoplan_52',
    model: 'Neoplan Tourliner',
    operator: 'Neoplan',
    totalSeats: 52,
    mainRows: 12,      // 12 × 4 = 48 + back bench 4 = 52
    colConfig: 'two_plus_two',
    hasBackBench: false,
    isMinivan: false,
  },
  '2m_hiace_14': {
    layoutType: '2m_hiace_14',
    model: 'Toyota HiAce 300 Series',
    operator: '2M Express',
    totalSeats: 14,
    mainRows: 4,       // 4 × 3 = 12 + back bench 2 = 14
    colConfig: 'two_plus_one',
    hasBackBench: true,
    isMinivan: true,
  },
};

/** Seat status seeds for mock data — index → booked/locked */
const makeStatusSeeds = (total: number): Record<number, 'BOOKED' | 'LOCKED'> => {
  // Deterministically mark some seats as booked/locked for visual richness
  const seeds: Record<number, 'BOOKED' | 'LOCKED'> = {};
  // ~25% booked, ~5% locked
  for (let i = 0; i < total; i++) {
    const hash = (i * 37 + 13) % 100;
    if (hash < 5) seeds[i] = 'LOCKED';
    else if (hash < 28) seeds[i] = 'BOOKED';
  }
  return seeds;
};

/**
 * Generates a TripSeat[] array matching the real seat layout of a given bus.
 * You can pass an optional `bookedIndexes` set to override specific seats.
 */
export function generateSeats(
  layoutType: BusLayoutType,
  tripId: string,
  busId: string,
  customBooked?: Set<number>,
  customLocked?: Set<number>,
): TripSeat[] {
  const cfg = BUS_CONFIGS[layoutType];
  const seats: TripSeat[] = [];
  const statusSeeds = customBooked || customLocked ? {} : makeStatusSeeds(cfg.totalSeats);

  let seatIndex = 0;

  const addSeat = (seatNumber: string, isWindow: boolean) => {
    let status: 'AVAILABLE' | 'LOCKED' | 'BOOKED' = 'AVAILABLE';
    if (customBooked?.has(seatIndex)) status = 'BOOKED';
    else if (customLocked?.has(seatIndex)) status = 'LOCKED';
    else if (statusSeeds[seatIndex] === 'BOOKED') status = 'BOOKED';
    else if (statusSeeds[seatIndex] === 'LOCKED') status = 'LOCKED';

    seats.push({
      id: `tripSeat-${tripId}-${seatIndex}`,
      tripId,
      seatId: `seat-${busId}-${seatIndex}`,
      status,
      seat: {
        id: `seat-${busId}-${seatIndex}`,
        busId,
        seatNumber,
        isWindow,
        createdAt: new Date().toISOString(),
      },
    });
    seatIndex++;
  };

  if (cfg.isMinivan) {
    // 2M Express HiAce: rows of 2+1 (left: win+aisle, right: win), back bench 2
    for (let r = 1; r <= cfg.mainRows; r++) {
      addSeat(`${r}A`, true);   // window left
      addSeat(`${r}B`, false);  // aisle left
      addSeat(`${r}C`, true);   // window right (single)
    }
    if (cfg.hasBackBench) {
      addSeat('BK1', true);
      addSeat('BK2', false);
    }
    return seats;
  }

  if (cfg.colConfig === 'two_plus_one') {
    // Premium 2+1: A(win), B(aisle) | aisle | C(win)
    for (let r = 1; r <= cfg.mainRows; r++) {
      addSeat(`${r}A`, true);
      addSeat(`${r}B`, false);
      addSeat(`${r}C`, true);
    }
  } else {
    // Standard 2+2: A(win), B(aisle) | aisle | C(aisle), D(win)
    for (let r = 1; r <= cfg.mainRows; r++) {
      addSeat(`${r}A`, true);
      addSeat(`${r}B`, false);
      addSeat(`${r}C`, false);
      addSeat(`${r}D`, true);
    }
  }

  // Back bench or back row
  if (cfg.hasBackBench) {
    // 5-across back bench
    addSeat('BK1', true);
    addSeat('BK2', false);
    addSeat('BK3', false);
    addSeat('BK4', false);
    addSeat('BK5', true);
  } else if (cfg.layoutType === 'stc_scania_56') {
    // STC last row: 4 seats flat
    const lastRow = cfg.mainRows + 1;
    addSeat(`${lastRow}A`, true);
    addSeat(`${lastRow}B`, false);
    addSeat(`${lastRow}C`, false);
    addSeat(`${lastRow}D`, true);
  } else if (cfg.layoutType === 'oa_yutong_44') {
    // OA last row: 4 seats
    const lastRow = cfg.mainRows + 1;
    addSeat(`${lastRow}A`, true);
    addSeat(`${lastRow}B`, false);
    addSeat(`${lastRow}C`, false);
    addSeat(`${lastRow}D`, true);
  } else if (cfg.layoutType === 'neoplan_52') {
    // Neoplan last row: 4 seats
    const lastRow = cfg.mainRows + 1;
    addSeat(`${lastRow}A`, true);
    addSeat(`${lastRow}B`, false);
    addSeat(`${lastRow}C`, false);
    addSeat(`${lastRow}D`, true);
  }

  return seats;
}

/** 2026 route fares (GHS) — keyed by "origin|destination" */
export const ROUTE_FARES_2026: Record<string, { standard: number; executive?: number }> = {
  'Accra|Kumasi':     { standard: 120, executive: 150 },
  'Kumasi|Accra':     { standard: 120, executive: 150 },
  'Accra|Tamale':     { standard: 290, executive: 360 },
  'Tamale|Accra':     { standard: 290, executive: 360 },
  'Accra|Takoradi':   { standard: 105, executive: 130 },
  'Takoradi|Accra':   { standard: 105, executive: 130 },
  'Kumasi|Cape Coast':{ standard: 90,  executive: 100 },
  'Cape Coast|Kumasi':{ standard: 90,  executive: 100 },
  'Accra|Ho':         { standard: 90,  executive: 100 },
  'Ho|Accra':         { standard: 90,  executive: 100 },
  'Tamale|Bolgatanga':{ standard: 90                  },
  'Bolgatanga|Tamale':{ standard: 90                  },
  'Accra|Sunyani':    { standard: 160, executive: 190 },
  'Accra|Koforidua':  { standard: 55                  },
  'Kumasi|Sunyani':   { standard: 65                  },
};

export function getFare(origin: string, destination: string, isExecutive = false): number {
  const key = `${origin}|${destination}`;
  const reverse = `${destination}|${origin}`;
  const fares = ROUTE_FARES_2026[key] || ROUTE_FARES_2026[reverse];
  if (!fares) return 120; // fallback
  return isExecutive && fares.executive ? fares.executive : fares.standard;
}
