import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// POST /api/payments/mpesa/callback — Safaricom webhook
export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("M-Pesa Callback Received:", JSON.stringify(body));

    const stk = body?.Body?.stkCallback;
    const resultCode = stk?.ResultCode;
    const ref = stk?.CallbackMetadata?.Item?.find(
      (i: any) => i.Name === "AccountReference" || i.Name === "MerchantRequestID"
    )?.Value || stk?.MerchantRequestID;

    if (!ref) {
      return NextResponse.json({ ok: false, error: "Reference not found in callback" });
    }

    // Try finding booking by reference or matching payment record
    const booking = await db.booking.findFirst({
      where: {
        OR: [
          { reference: ref },
          { id: ref }
        ]
      }
    });

    if (!booking) {
      return NextResponse.json({ ok: false, error: "Booking matching reference not found" });
    }

    if (resultCode === 0) {
      // Payment success
      const transactionId = stk?.CallbackMetadata?.Item?.find(
        (i: any) => i.Name === "MpesaReceiptNumber"
      )?.Value;

      await db.payment.updateMany({
        where: { bookingId: booking.id },
        data: {
          status: "COMPLETED",
          paidAt: new Date(),
          method: "mpesa",
          gatewayReference: transactionId || ref,
        },
      });

      await db.booking.update({
        where: { id: booking.id },
        data: { status: "CONFIRMED" },
      });

      console.log(`M-Pesa Payment Successful for booking ref: ${booking.reference}`);
    } else {
      // Payment failed
      await db.payment.updateMany({
        where: { bookingId: booking.id },
        data: { status: "FAILED" },
      });
      console.log(`M-Pesa Payment Failed with code ${resultCode} for booking ref: ${booking.reference}`);
    }

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }
}
