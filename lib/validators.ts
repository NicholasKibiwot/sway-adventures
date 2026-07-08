import { z } from "zod";

export const InquirySchema = z.object({
  fullName: z.string().min(2).max(80),
  phone: z.string().min(8).max(20),
  email: z.string().email().optional().or(z.literal("")),
  message: z.string().min(10).max(2000),
  source: z.string().optional(),
});

export const BookingSchema = z.object({
  fullName: z.string().min(2).max(80),
  phone: z.string().min(8).max(20),
  email: z.string().email().optional().or(z.literal("")),
  tripId: z.string(),
  tripDateId: z.string(),
  stayOptionId: z.string().optional().nullable(),
  bookingType: z.enum(["TRIP_ONLY", "TRIP_AND_STAY", "CUSTOM_QUOTE"]),
  guests: z.number().int().min(1).max(50).default(1),
  notes: z.string().max(500).optional().nullable(),
  currency: z.enum(["KES", "USD"]).default("KES"),
});

export const PaymentInitSchema = z.object({
  bookingId: z.string(),
  gateway: z.enum(["MPESA", "STRIPE", "PAYPAL", "PESAPAL", "FLUTTERWAVE"]),
  phone: z.string().optional(), // for MPESA STK push
  currency: z.enum(["KES", "USD"]).default("KES"),
});

export type InquiryInput = z.infer<typeof InquirySchema>;
export type BookingInput = z.infer<typeof BookingSchema>;
export type PaymentInitInput = z.infer<typeof PaymentInitSchema>;
