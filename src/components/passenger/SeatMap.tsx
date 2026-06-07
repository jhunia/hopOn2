'use client';

import React from 'react';
import type { TripSeat } from '@/types';
import type { BusLayoutType } from '@/lib/busLayouts';
import { BUS_CONFIGS } from '@/lib/busLayouts';
import { getSeatColor } from '@/lib/utils';
import { Armchair } from 'lucide-react';

interface SeatMapProps {
  seats: TripSeat[];
  selectedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
  passengerCount: number;
  layoutType?: BusLayoutType;
}

const BACK_BENCH_PREFIXES = ['BK'];
function isBackBench(seatNumber: string) {
  return BACK_BENCH_PREFIXES.some((p) => seatNumber.startsWith(p));
}

function SeatButton({
  seat,
  isSelected,
  isDisabled,
  onClick,
}: {
  seat: TripSeat;
  isSelected: boolean;
  isDisabled: boolean;
  onClick: () => void;
}) {
  const seatNum = seat.seat?.seatNumber ?? '?';
  const isWindow = seat.seat?.isWindow ?? false;

  return (
    <button
      disabled={isDisabled}
      onClick={onClick}
      title={`Seat ${seatNum}${isWindow ? ' (Window)' : ''}`}
      className={[
        'relative w-full aspect-square rounded-xl border-2 font-bold text-xs',
        'flex flex-col items-center justify-center transition-all duration-200',
        'select-none',
        isSelected ? getSeatColor('SELECTED') : getSeatColor(seat.status),
        !isDisabled && seat.status === 'AVAILABLE' && !isSelected
          ? 'hover:-translate-y-0.5 hover:shadow-md cursor-pointer'
          : '',
        isDisabled && seat.status !== 'AVAILABLE' ? 'cursor-not-allowed opacity-70' : '',
      ].join(' ')}
    >
      <Armchair className="w-3.5 h-3.5" />
      <span className="text-[8px] mt-0.5 font-black leading-none">{seatNum}</span>
      {isWindow && seat.status === 'AVAILABLE' && !isSelected && (
        <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-blue-400/80 border border-white" title="Window seat" />
      )}
    </button>
  );
}

export default function SeatMap({
  seats,
  selectedSeatIds,
  onToggleSeat,
  passengerCount,
  layoutType = 'vip_yutong_49',
}: SeatMapProps) {
  const cfg = BUS_CONFIGS[layoutType];
  const isMinivan = cfg.isMinivan;
  const is2Plus1 = cfg.colConfig === 'two_plus_one';

  // Partition seats into main rows + back bench
  const mainSeats = seats.filter((s) => !isBackBench(s.seat?.seatNumber ?? ''));
  const backBenchSeats = seats.filter((s) => isBackBench(s.seat?.seatNumber ?? ''));

  // Build rows from main seats
  const seatsPerRow = is2Plus1 ? 3 : 4;
  const rows: TripSeat[][] = [];
  for (let i = 0; i < mainSeats.length; i += seatsPerRow) {
    rows.push(mainSeats.slice(i, i + seatsPerRow));
  }

  const selectedCount = selectedSeatIds.length;
  const capReached = selectedCount >= passengerCount;

  const renderSeat = (seat: TripSeat | undefined) => {
    if (!seat) return <div className="w-full aspect-square" />;
    const isSelected = selectedSeatIds.includes(seat.id);
    const isUnavailable = seat.status !== 'AVAILABLE';
    const isDisabled = isUnavailable || (!isSelected && capReached);

    return (
      <SeatButton
        key={seat.id}
        seat={seat}
        isSelected={isSelected}
        isDisabled={isDisabled}
        onClick={() => onToggleSeat(seat.id)}
      />
    );
  };

  return (
    <div className="w-full bg-white rounded-3xl border border-hop-border/30 p-6 sm:p-8">

      {/* Bus model badge */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2 text-xs font-bold text-hop-muted">
          <span className="px-2.5 py-1 bg-hop-ink text-white rounded-lg text-[10px] font-black uppercase tracking-wider">
            {cfg.operator}
          </span>
          <span>{cfg.model}</span>
        </div>
        <span className="text-[10px] font-bold text-hop-muted">{cfg.totalSeats} seats</span>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 border-b border-hop-border/30 pb-5">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md border-2 border-hop-green bg-hop-green-light" />
          <span className="text-[11px] font-semibold text-hop-ink">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-hop-orange border-2 border-hop-orange" />
          <span className="text-[11px] font-semibold text-hop-ink">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md border-2 border-red-300 bg-red-50" />
          <span className="text-[11px] font-semibold text-hop-ink">Booked</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md border-2 border-amber-300 bg-amber-50" />
          <span className="text-[11px] font-semibold text-hop-ink">Locked</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-400/80 border border-white" />
          <span className="text-[11px] font-semibold text-hop-ink">Window</span>
        </div>
      </div>

      {/* Selection counter */}
      <div className={[
        'flex items-center justify-center mb-5 px-4 py-2.5 rounded-2xl text-sm font-bold transition-colors',
        capReached
          ? 'bg-hop-green/10 text-hop-green border border-hop-green/30'
          : 'bg-hop-orange/10 text-hop-orange border border-hop-orange/20',
      ].join(' ')}>
        {capReached
          ? `✓ ${selectedCount} of ${passengerCount} seat${passengerCount > 1 ? 's' : ''} selected`
          : `Select ${passengerCount - selectedCount} more seat${(passengerCount - selectedCount) > 1 ? 's' : ''} (${selectedCount}/${passengerCount})`}
      </div>

      {/* Bus outline */}
      <div className={[
        'mx-auto border-4 border-hop-dark rounded-[40px] px-4 py-6 relative shadow-lg',
        isMinivan ? 'max-w-[200px]' : is2Plus1 ? 'max-w-[260px]' : 'max-w-[300px]',
      ].join(' ')}>

        {/* Driver cabin */}
        <div className="flex items-center justify-between border-b-2 border-dashed border-hop-border pb-4 mb-5">
          <div className="flex flex-col items-center">
            <div className="w-7 h-7 rounded-full border-4 border-hop-dark flex items-center justify-center relative">
              <div className="absolute w-[2px] h-full bg-hop-dark" />
              <div className="absolute w-full h-[2px] bg-hop-dark" />
            </div>
            <span className="text-[8px] font-black text-hop-muted uppercase tracking-widest mt-1">DRIVER</span>
          </div>
          <div className="text-[10px] font-bold text-hop-orange bg-hop-orange/10 px-2.5 py-1 rounded-full border border-hop-orange/20">
            DOOR
          </div>
        </div>

        {/* Column labels */}
        {!isMinivan && (
          <div className={[
            'grid mb-2 text-center',
            is2Plus1 ? 'grid-cols-5' : 'grid-cols-5',
          ].join(' ')}>
            <div className="col-span-2 grid grid-cols-2 gap-2 text-[8px] font-black text-hop-muted uppercase tracking-wider">
              <span className="text-center">A</span>
              <span className="text-center">B</span>
            </div>
            <div />
            <div className="col-span-2 grid grid-cols-2 gap-2 text-[8px] font-black text-hop-muted uppercase tracking-wider">
              {is2Plus1
                ? <span className="col-span-2 text-center">C</span>
                : <>
                    <span className="text-center">C</span>
                    <span className="text-center">D</span>
                  </>
              }
            </div>
          </div>
        )}

        {/* Seat rows */}
        <div className="space-y-2.5">
          {rows.map((rowSeats, rowIdx) => {
            if (is2Plus1 || isMinivan) {
              // 2+1 or minivan layout: left pair + aisle + single right
              return (
                <div key={rowIdx} className="grid grid-cols-5 items-center gap-2">
                  <div className="col-span-2 grid grid-cols-2 gap-2">
                    {renderSeat(rowSeats[0])}
                    {renderSeat(rowSeats[1])}
                  </div>
                  <div className="flex justify-center text-[7px] font-black text-hop-muted/60 uppercase tracking-wider">
                    │
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <div className="w-full max-w-[calc(50%+2px)]">
                      {renderSeat(rowSeats[2])}
                    </div>
                  </div>
                </div>
              );
            }
            // Standard 2+2
            return (
              <div key={rowIdx} className="grid grid-cols-5 items-center gap-2">
                <div className="col-span-2 grid grid-cols-2 gap-2">
                  {renderSeat(rowSeats[0])}
                  {renderSeat(rowSeats[1])}
                </div>
                <div className="flex justify-center text-[7px] font-black text-hop-muted/60 uppercase">
                  │
                </div>
                <div className="col-span-2 grid grid-cols-2 gap-2">
                  {renderSeat(rowSeats[2])}
                  {renderSeat(rowSeats[3])}
                </div>
              </div>
            );
          })}
        </div>

        {/* Back bench */}
        {backBenchSeats.length > 0 && (
          <>
            <div className="border-t-2 border-dashed border-hop-border mt-4 mb-3" />
            <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${backBenchSeats.length}, 1fr)` }}>
              {backBenchSeats.map((s) => renderSeat(s))}
            </div>
            <p className="text-center text-[8px] font-black text-hop-muted uppercase tracking-wider mt-2">
              Back Row
            </p>
          </>
        )}

        {/* Rear */}
        <div className="text-center mt-4 text-[8px] font-black text-hop-muted uppercase tracking-wider border-t border-hop-border/30 pt-3">
          {cfg.isMinivan ? '🚐 Rear Exit' : '🚽 Rear Restrooms'}
        </div>
      </div>
    </div>
  );
}
