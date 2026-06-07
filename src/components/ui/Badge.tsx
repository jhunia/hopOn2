import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'live';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

const variants = {
  success: 'bg-hop-green-light text-hop-green border-hop-green/20',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-red-50 text-red-600 border-red-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  neutral: 'bg-gray-50 text-gray-600 border-gray-200',
  live: 'bg-hop-green-light text-hop-green border-hop-green/20',
};

const dotColors = {
  success: 'bg-hop-green',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
  neutral: 'bg-gray-400',
  live: 'bg-hop-green',
};

export default function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  className,
  dot = false,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-semibold border rounded-full',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        variants[variant],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full flex-shrink-0',
            dotColors[variant],
            variant === 'live' && 'animate-pulse-live'
          )}
        />
      )}
      {children}
    </span>
  );
}
