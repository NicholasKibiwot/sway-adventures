import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { PaymentInitSchema } from "@/lib/validators";
import { initiateStkPush } from "@/lib/payments/mpesa";
import { createStripePaymentIntent } from "@/lib/payments/stripe";
import { createPaypalOrder } from "@/lib/payments/paypal";

// POST /api/payments/initiate
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = PaymentInitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { bookingId, gateway, phone, currency } = parsed.data;
  const booking = await db.booking.findUnique({ where: { id: bookingId } });
  if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

  let result: any = {};

  if (gateway === "MPESA") {
    if (!phone) return NextResponse.json({ error: "Phone required for M-Pesa" }, { status: 400 });
    result = await initiateStkPush({
      phone,
      amount: booking.totalAmount,
      reference: booking.reference,
      description: "SWAY Adventures Booking",
    });
  }

  if (gateway === "STRIPE") {
    const amountUSD = Math.round((booking.totalAmount / 130) * 100); // KES to USD cents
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

  // Create payment record
  await db.payment.create({
    data: {
      bookingId,
      amount: booking.totalAmount,
      currency: booking.currency,
      gateway: gateway as any,
      status: "PENDING",
    },
  });

  return NextResponse.json({ data: result });
}
