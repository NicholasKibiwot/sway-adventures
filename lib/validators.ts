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
  type: z.enum(["TOUR", "HOTEL", "TOUR_AND_HOTEL"]),
  tourId: z.string().optional(),
  hotelId: z.string().optional(),
  roomId: z.string().optional(),
  guests: z.number().int().min(1).max(50),
  travelDate: z.string().optional(),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  notes: z.string().max(500).optional(),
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
