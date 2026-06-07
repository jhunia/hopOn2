import React from 'react';

export default function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-hop-green-light border border-hop-green/20 rounded-full text-[10px] font-black text-hop-green uppercase tracking-wider">
      <span className="w-1.5 h-1.5 rounded-full bg-hop-green animate-pulse-live" />
      LIVE BUS
    </span>
  );
}
