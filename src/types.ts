/**
 * AeroLocal Concord - AI Travel Concierge Type Definitions
 */

export interface TripRequest {
  startCity: string;
  destination: string;
  durationDays: number;
  startDate: string;
  pace: string; // 'relaxed' | 'balanced' | 'active'
  budgetTier: string; // 'budget' | 'comfort' | 'luxury'
  interests: string[];
  coTravelers: string; // 'alone' | 'couple' | 'family' | 'friends'
}

export type ItineraryItemType = 'transit' | 'hotel' | 'guide' | 'sight' | 'meal';

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: ItineraryItemType;
  cost: number;
  location: string;
  supplierName?: string;
  supplierPhone?: string;
  status: 'provisional' | 'confirmed' | 'supplier_check' | 'exception';
  notificationSent?: boolean;
}

export interface ItineraryDay {
  dayNumber: number;
  theme: string;
  summary: string;
  items: ItineraryItem[];
  contingencyAlt: string;
}

export interface LocalRepresentative {
  name: string;
  avatar: string;
  role: string;
  hub: string;
  whatsappNumber: string;
  satisfactionRate: number;
  activeStatus: string;
}

export interface CoTraveler {
  name: string;
  avatar: string;
  age: number;
  origin: string;
}

export interface TripItinerary {
  id: string;
  startCity: string;
  destination: string;
  startDate: string;
  durationDays: number;
  totalCostInr: number;
  travelerName: string;
  pace: string;
  budgetTier: string;
  localRep: LocalRepresentative;
  coTravelers: CoTraveler[];
  days: ItineraryDay[];
  whatsappReadyText: string;
}

export interface SupportMessage {
  id: string;
  sender: 'client' | 'rep' | 'system';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Supplier {
  id: string;
  name: string;
  type: 'hotel' | 'train' | 'taxi' | 'guide';
  contactName: string;
  phone: string;
  region: string;
  slaPercent: number;
  baseRateInr: number;
  activeStatus: 'active' | 'inactive';
}

export interface ActiveBookingRequest {
  id: string;
  tripId: string;
  travelerName: string;
  destination: string;
  serviceType: 'hotel' | 'train' | 'taxi' | 'guide';
  serviceDetails: string;
  costInr: number;
  supplierId: string;
  supplierName: string;
  timeLimitMin: number;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface KPIOverview {
  totalTripsBooked: number;
  activeTravelers: number;
  totalRevenueInr: number;
  avgTimeForConfirmS: number;
  confirmationRatePercent: number;
  travelerNps: number;
}
