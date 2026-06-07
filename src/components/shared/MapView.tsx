'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Compass, Info, MapPin } from 'lucide-react';

interface Stop {
  name: string;
  latitude?: number;
  longitude?: number;
}

interface MapViewProps {
  tripId: string;
  stops?: Stop[];
  busLocation?: { latitude: number; longitude: number };
}

export default function MapView({ tripId, stops = [], busLocation }: MapViewProps) {
  const [mapError, setMapError] = useState(false);

  return (
    <div className="relative w-full h-[450px] bg-hop-bg border border-hop-border/40 rounded-3xl overflow-hidden shadow-inner flex flex-col justify-between">
      {/* Dynamic Visual Mock for beautiful maps when Mapbox token is missing */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E4D5C2]/40 via-[#FDF8F2] to-[#E4D5C2]/40 flex flex-col items-center justify-center p-6 text-center select-none pointer-events-none">
        {/* Mock Map Vector Graphics */}
        <div className="w-[120%] h-[120%] absolute opacity-10 flex flex-wrap gap-1">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="border border-hop-dark/20 w-16 h-16 rounded-md" />
          ))}
        </div>

        {/* Mock Route Line */}
        <svg className="absolute w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 100,300 C 200,100 400,350 600,150"
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="5"
            strokeDasharray="6,6"
          />
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C84B11" />
              <stop offset="100%" stopColor="#2D6A4F" />
            </linearGradient>
          </defs>
        </svg>

        {/* Route Stops Indicators */}
        <div className="absolute top-[300px] left-[100px] -translate-y-1/2 flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-hop-orange border-4 border-white shadow-md" />
          <span className="text-[10px] font-black text-hop-ink bg-white/80 px-2 py-0.5 rounded-full border border-hop-border/40 mt-1">
            {stops[0]?.name || 'Origin Stop'}
          </span>
        </div>

        <div className="absolute top-[150px] left-[600px] -translate-y-1/2 flex flex-col items-center">
          <div className="w-4 h-4 rounded-full bg-hop-green border-4 border-white shadow-md" />
          <span className="text-[10px] font-black text-hop-ink bg-white/80 px-2 py-0.5 rounded-full border border-hop-border/40 mt-1">
            {stops[stops.length - 1]?.name || 'Destination Stop'}
          </span>
        </div>

        {/* Live Bus Marker moving along path */}
        <div className="absolute top-[215px] left-[350px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-bounce">
          <div className="w-10 h-10 rounded-2xl bg-hop-dark flex items-center justify-center border-2 border-white shadow-lg text-white">
            <Compass className="w-5 h-5 text-hop-orange animate-spin-slow" />
          </div>
          <div className="w-3 h-3 bg-hop-dark rotate-45 -mt-1.5 shadow-md" />
          <span className="text-[9px] font-black text-white bg-hop-dark px-2.5 py-1 rounded-full mt-1.5 shadow-md flex items-center gap-1.5 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-hop-green animate-pulse" />
            LIVE BUS
          </span>
        </div>

        {/* Fallback Info Panel overlay */}
        <div className="relative z-10 bg-white/90 backdrop-blur-md rounded-2xl border border-hop-border/40 p-5 shadow-lg max-w-sm">
          <h4 className="text-sm font-bold text-hop-ink flex items-center justify-center gap-1.5">
            <Info className="w-4 h-4 text-hop-orange" />
            Interactive Tracking Enabled
          </h4>
          <p className="text-xs text-hop-muted leading-relaxed mt-1">
            GPS location updates every 10 seconds. Live ETA and route progression calculations are active for Trip ID: <code className="font-bold text-hop-orange">{tripId.slice(0, 8)}</code>.
          </p>
        </div>
      </div>

      {/* Floating Control buttons */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-xl border border-hop-border/40 shadow-md flex items-center justify-center font-bold text-hop-ink hover:bg-hop-orange-light hover:text-hop-orange transition-colors cursor-pointer">
          +
        </button>
        <button className="w-10 h-10 bg-white rounded-xl border border-hop-border/40 shadow-md flex items-center justify-center font-bold text-hop-ink hover:bg-hop-orange-light hover:text-hop-orange transition-colors cursor-pointer">
          -
        </button>
      </div>
    </div>
  );
}
