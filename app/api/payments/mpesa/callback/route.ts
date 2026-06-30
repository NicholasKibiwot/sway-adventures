import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST /api/payments/mpesa/callback — Safaricom webhook
export async function POST(req: Request) {
  const body = await req.json();
  const stk = body?.Body?.stkCallback;
  const resultCode = stk?.ResultCode;
  const ref = stk?.CallbackMetadata?.Item?.find(
    (i: any) => i.Name === "AccountReference"
  )?.Value;

  if (!ref) return NextResponse.json({ ok: false });

  const booking = await db.booking.findFirst({ where: { reference: ref } });
  if (!booking) return NextResponse.json({ ok: false });

  if (resultCode === 0) {
    // Payment success
    await db.payment.updateMany({
      where: { bookingId: booking.id },
      data: { status: "COMPLETED", paidAt: new Date(), method: "mpesa" },
    });
    await db.booking.update({
      where: { id: booking.id },
      data: { status: "CONFIRMED" },
    });
  } else {
    await db.payment.updateMany({
      where: { bookingId: booking.id },
      data: { status: "FAILED" },
    });
  }

  return NextResponse.json({ ok: true });
}
