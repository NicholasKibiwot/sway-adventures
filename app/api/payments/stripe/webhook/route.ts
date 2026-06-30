import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { constructStripeEvent } from "@/lib/payments/stripe";

export const config = { api: { bodyParser: false } };

// POST /api/payments/stripe/webhook
export async function POST(req: Request) {
  const payload = Buffer.from(await req.arrayBuffer());
  const sig = req.headers.get("stripe-signature") ?? "";

  let event;
  try {
    event = await constructStripeEvent(payload, sig);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "payment_intent.succeeded") {
    const intent = event.data.object as any;
    const bookingId = intent.metadata?.bookingId;
    if (bookingId) {
      await db.payment.updateMany({
        where: { bookingId },
        data: { status: "COMPLETED", paidAt: new Date(), gatewayRef: intent.id },
      });
      await db.booking.update({ where: { id: bookingId }, data: { status: "CONFIRMED" } });
    }
  }

  return NextResponse.json({ received: true });
}
