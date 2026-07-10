import { Destination as PrismaDestination, Trip as PrismaTrip, TripDate as PrismaTripDate, PartnerStay as PrismaPartnerStay, TripStayOption as PrismaTripStayOption, Booking as PrismaBooking, Payment as PrismaPayment, Customer as PrismaCustomer, Inquiry as PrismaInquiry, Testimonial as PrismaTestimonial, HeroSlide as PrismaHeroSlide } from "@prisma/client";

export type Customer = PrismaCustomer;
export type Testimonial = PrismaTestimonial;
export type Inquiry = PrismaInquiry;
export type HeroSlide = PrismaHeroSlide;

export interface Destination extends PrismaDestination {
  trips?: Trip[];
  partnerStays?: PartnerStay[];
}

export interface TripImage {
  id: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface Itinerary {
  id: string;
  dayNumber: number;
  title: string;
  details: string;
}

export interface TripInclusion {
  id: string;
  label: string;
  included: boolean;
}

export interface TripDate extends PrismaTripDate {}

export interface PartnerStayImage {
  id: string;
  url: string;
  alt: string;
  sortOrder: number;
}

export interface PartnerStay extends PrismaPartnerStay {
  images?: PartnerStayImage[];
  destination?: Destination;
}

export interface TripStayOption extends PrismaTripStayOption {
  partnerStay?: PartnerStay;
  trip?: Trip;
}

export interface Trip extends PrismaTrip {
  destination?: Destination;
  images?: TripImage[];
  itineraries?: Itinerary[];
  inclusions?: TripInclusion[];
  dates?: TripDate[];
  stayOptions?: TripStayOption[];
}

export interface Booking extends PrismaBooking {
  customer?: Customer;
  trip?: Trip;
  tripDate?: TripDate;
  stayOption?: TripStayOption;
  payment?: Payment;
}

export interface Payment extends PrismaPayment {
  booking?: Booking;
}

export interface DestinationInput {
  name: string;
  region: string;
  summary: string;
  heroImage: string;
  bestMonths: string[];
  tripTypes: string[];
  isFeatured?: boolean;
}

export interface TripInput {
  destinationId: string;
  title: string;
  summary: string;
  description: string;
  durationDays: number;
  basePrice: number;
  currency?: string;
  tripType: string;
  difficulty: string;
  groupSizeMin?: number;
  groupSizeMax?: number;
  isFeatured?: boolean;
  isActive?: boolean;
  images: { url: string; alt: string; sortOrder?: number }[];
  itineraries: { dayNumber: number; title: string; details: string }[];
  inclusions: { label: string; included: boolean }[];
  dates: { startDate: string; endDate: string; capacity: number }[];
}

export interface PartnerStayInput {
  name: string;
  destinationId: string;
  type: string;
  starRating?: number;
  description: string;
  amenities: string[];
  isPartner?: boolean;
  isActive?: boolean;
  images: { url: string; alt: string; sortOrder?: number }[];
}
