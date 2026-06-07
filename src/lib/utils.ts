import { format, formatDistanceToNow, parseISO } from 'date-fns';

/** Merge class names, filtering out falsy values */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/** Format amount as Ghana Cedis */
export function formatGHS(amount: number): string {
  return `GHS ${amount.toFixed(2)}`;
}

/** Format date to readable string */
export function formatDate(dateStr: string, fmt: string = 'MMM d, yyyy'): string {
  return format(parseISO(dateStr), fmt);
}

/** Format time from date string */
export function formatTime(dateStr: string): string {
  return format(parseISO(dateStr), 'h:mm a');
}

/** Format date relative to now */
export function formatRelative(dateStr: string): string {
  return formatDistanceToNow(parseISO(dateStr), { addSuffix: true });
}

/** Format duration in minutes to human readable */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/** Format distance */
export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km.toFixed(1)} km`;
}

/** Generate initials from name */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/** Truncate text with ellipsis */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

/** Get status color classes */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    // Trip statuses
    SCHEDULED: 'bg-blue-50 text-blue-700 border-blue-200',
    BOARDING: 'bg-amber-50 text-amber-700 border-amber-200',
    DEPARTED: 'bg-hop-green-light text-hop-green border-hop-green/20',
    ON_ROUTE: 'bg-hop-green-light text-hop-green border-hop-green/20',
    COMPLETED: 'bg-gray-50 text-gray-600 border-gray-200',
    CANCELLED: 'bg-red-50 text-red-600 border-red-200',
    // Booking statuses
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    CONFIRMED: 'bg-hop-green-light text-hop-green border-hop-green/20',
    BOARDED: 'bg-blue-50 text-blue-700 border-blue-200',
    REFUNDED: 'bg-purple-50 text-purple-600 border-purple-200',
    // Payment statuses
    PAID: 'bg-hop-green-light text-hop-green border-hop-green/20',
    FAILED: 'bg-red-50 text-red-600 border-red-200',
    // Company statuses
    PENDING_APPROVAL: 'bg-amber-50 text-amber-700 border-amber-200',
    APPROVED: 'bg-hop-green-light text-hop-green border-hop-green/20',
    SUSPENDED: 'bg-red-50 text-red-600 border-red-200',
  };
  return colors[status] || 'bg-gray-50 text-gray-600 border-gray-200';
}

/** Get seat status color */
export function getSeatColor(status: string): string {
  const colors: Record<string, string> = {
    AVAILABLE: 'bg-hop-green-light border-hop-green text-hop-green hover:bg-hop-green hover:text-white cursor-pointer',
    LOCKED: 'bg-amber-50 border-amber-300 text-amber-600 cursor-not-allowed',
    BOOKED: 'bg-red-50 border-red-300 text-red-600 cursor-not-allowed',
    OCCUPIED: 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed',
    SELECTED: 'bg-hop-orange border-hop-orange text-white cursor-pointer',
  };
  return colors[status] || colors.AVAILABLE;
}
