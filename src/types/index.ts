// ─── Enums ──────────────────────────────────────────────────────

export type Role = 'PASSENGER' | 'DRIVER' | 'COMPANY_ADMIN' | 'PLATFORM_ADMIN';
export type TripStatus = 'SCHEDULED' | 'BOARDING' | 'DEPARTED' | 'ON_ROUTE' | 'COMPLETED' | 'CANCELLED';
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'BOARDED' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';
export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
export type CompanyStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'SUSPENDED';
export type SeatStatus = 'AVAILABLE' | 'LOCKED' | 'BOOKED' | 'OCCUPIED';

// ─── Models ─────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: Role;
  isVerified: boolean;
  isSuspended: boolean;
  fcmToken?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransportCompany {
  id: string;
  name: string;
  logoUrl?: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  status: CompanyStatus;
  adminId: string;
  createdAt: string;
  updatedAt: string;
}

export interface DriverProfile {
  id: string;
  userId: string;
  companyId: string;
  licenseNo: string;
  isActive: boolean;
  createdAt: string;
  user?: User;
  company?: TransportCompany;
}

export interface Bus {
  id: string;
  companyId: string;
  plateNumber: string;
  model: string;
  totalSeats: number;
  seatLayout: { rows: number; cols: number };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Seat {
  id: string;
  busId: string;
  seatNumber: string;
  isWindow: boolean;
  createdAt: string;
}

export interface Route {
  id: string;
  companyId: string;
  name: string;
  origin: string;
  destination: string;
  distanceKm: number;
  isActive: boolean;
  createdAt: string;
  stops?: RouteStop[];
  company?: TransportCompany;
}

export interface RouteStop {
  id: string;
  routeId: string;
  name: string;
  sequenceNo: number;
  distanceFromOriginKm: number;
  estimatedMinutesFromOrigin: number;
  latitude: number;
  longitude: number;
}

export interface Trip {
  id: string;
  busId: string;
  routeId: string;
  companyId: string;
  driverId?: string;
  departureTime: string;
  status: TripStatus;
  availableSeats: number;
  baseFareGhs: number;
  createdAt: string;
  updatedAt: string;
  bus?: Bus;
  route?: Route;
  company?: TransportCompany;
  driver?: DriverProfile;
}

export interface TripSeat {
  id: string;
  tripId: string;
  seatId: string;
  status: SeatStatus;
  seat?: Seat;
}

export interface Booking {
  id: string;
  userId: string;
  tripId: string;
  seatId: string;
  boardingStopId: string;
  dropoffStopId: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  fareGhs: number;
  platformFeeGhs: number;
  qrCode: string;
  qrCodeImage?: string;
  scannedAt?: string;
  alightedAt?: string;
  paystackRef?: string;
  paystackAuthUrl?: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  trip?: Trip;
  seat?: Seat;
  boardingStop?: RouteStop;
  dropoffStop?: RouteStop;
  ticket?: Ticket;
}

export interface Ticket {
  id: string;
  bookingId: string;
  ticketNo: string;
  issuedAt: string;
}

export interface BusLocation {
  tripId: string;
  latitude: number;
  longitude: number;
  speed?: number;
  heading?: number;
  recordedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  isRead: boolean;
  data?: Record<string, unknown>;
  createdAt: string;
}

// ─── API Response Types ─────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface FareEstimate {
  distanceKm: number;
  baseFare: number;
  discount: number;
  fare: number;
  platformFee: number;
  total: number;
}

export interface SeatLock {
  lockToken: string;
  expiresAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface DashboardStats {
  totalUsers: number;
  verifiedUsers: number;
  pendingCompanies: number;
  activeTrips: number;
  todayRevenue: number;
  totalRevenue: number;
  todayBookings: number;
  totalBookings: number;
}
