import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/bookings/:id — get booking status
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const booking = await db.booking.findUnique({
    where: { id: params.id },
    include: { tour: true, hotel: true, room: true, payment: true, customer: true },
  });
  if (!booking) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: booking });
}
