import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/bookings/:id — get booking status
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const booking = await db.booking.findUnique({
      where: { id: params.id },
      include: {
        customer: true,
        trip: { include: { destination: true } },
        tripDate: true,
        stayOption: { include: { partnerStay: true } },
        payment: true,
      },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json({ data: booking });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/bookings/:id — cancel booking (re-adjust capacity)
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const booking = await db.booking.findUnique({
      where: { id: params.id },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // Restore tripDate capacity
    await db.tripDate.update({
      where: { id: booking.tripDateId },
      data: { spotsLeft: { increment: booking.guests } },
    });

    // Delete or cancel booking (we will just mark it CANCELLED or delete it)
    const updated = await db.booking.update({
      where: { id: params.id },
      data: { status: "CANCELLED" },
    });

    return NextResponse.json({ data: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 550 });
  }
}
