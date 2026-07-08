import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { constructStripeEvent } from "@/lib/payments/stripe";

export const config = { api: { bodyParser: false } };

// POST /api/payments/stripe/webhook
export async function POST(req: Request) {
  try {
    const payload = Buffer.from(await req.arrayBuffer());
    const sig = req.headers.get("stripe-signature") ?? "";

    let event;
    try {
      event = await constructStripeEvent(payload, sig);
    } catch (err: any) {
      return NextResponse.json({ error: `Invalid signature: ${err.message}` }, { status: 400 });
    }

    if (event.type === "payment_intent.succeeded") {
      const intent = event.data.object as any;
      const bookingId = intent.metadata?.bookingId;
      if (bookingId) {
        // Update payment table using gatewayReference
        await db.payment.updateMany({
          where: { bookingId },
          data: {
            status: "COMPLETED",
            paidAt: new Date(),
            gatewayReference: intent.id,
            method: "card",
          },
        });

        // Confirm booking status
        await db.booking.update({
          where: { id: bookingId },
          data: { status: "CONFIRMED" },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
