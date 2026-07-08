import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { PaymentInitSchema } from "@/lib/validators";
import { initiateStkPush } from "@/lib/payments/mpesa";
import { createStripePaymentIntent } from "@/lib/payments/stripe";
import { createPaypalOrder } from "@/lib/payments/paypal";
import { initiateFlutterwavePayment } from "@/lib/payments/flutterwave";

// POST /api/payments/initiate
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = PaymentInitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const { bookingId, gateway, phone, currency } = parsed.data;

    // Fetch booking details
    const booking = await db.booking.findUnique({
      where: { id: bookingId },
      include: { customer: true },
    });
    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    let result: any = {};
    const email = booking.customer?.email || "guest@swayadventures.co.ke";
    const fullName = booking.customer?.fullName || "Guest Traveler";

    if (gateway === "MPESA") {
      const activePhone = phone || booking.customer?.phone;
      if (!activePhone) {
        return NextResponse.json({ error: "Phone number required for M-Pesa push" }, { status: 400 });
      }
      result = await initiateStkPush({
        phone: activePhone,
        amount: booking.totalAmount,
        reference: booking.reference,
        description: `SWAY Booking ${booking.reference}`,
      });
    }

    if (gateway === "STRIPE") {
      const amountUSD = Math.round((booking.totalAmount / 130) * 100); // convert KES to USD cents
      result = await createStripePaymentIntent({
        amount: amountUSD,
        currency: "usd",
        metadata: { bookingId, reference: booking.reference },
      });
    }

    if (gateway === "PAYPAL") {
      const amountUSD = booking.totalAmount / 130;
      result = await createPaypalOrder({
        amount: amountUSD,
        bookingRef: booking.reference,
      });
    }

    if (gateway === "FLUTTERWAVE") {
      const activePhone = phone || booking.customer?.phone || "";
      result = await initiateFlutterwavePayment({
        amount: booking.totalAmount,
        currency: booking.currency,
        email,
        phone: activePhone,
        txRef: booking.reference,
        redirectUrl: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/booking/confirmation?id=${bookingId}`,
      });
    }

    // Upsert or create Payment record
    const payment = await db.payment.upsert({
      where: { bookingId },
      create: {
        bookingId,
        amount: booking.totalAmount,
        currency: booking.currency,
        gateway,
        status: "PENDING",
      },
      update: {
        amount: booking.totalAmount,
        currency: booking.currency,
        gateway,
        status: "PENDING",
      },
    });

    return NextResponse.json({ data: { ...result, paymentId: payment.id } });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
