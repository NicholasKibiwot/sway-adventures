import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { BookingSchema } from "@/lib/validators";

// POST /api/bookings — create a booking
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = BookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const d = parsed.data;

  // Upsert customer
  let customer = d.email
    ? await db.customer.findUnique({ where: { email: d.email } })
    : null;

  if (!customer) {
    customer = await db.customer.create({
      data: { fullName: d.fullName, phone: d.phone, email: d.email || undefined },
    });
  }

  // Resolve tour amount
  let totalAmount = 0;
  if (d.tourId) {
    const tour = await db.tour.findUnique({ where: { id: d.tourId } });
    totalAmount += (tour?.price ?? 0) * d.guests;
  }
  if (d.roomId && d.checkIn && d.checkOut) {
    const room = await db.hotelRoom.findUnique({ where: { id: d.roomId } });
    const nights = Math.ceil(
      (new Date(d.checkOut).getTime() - new Date(d.checkIn).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    totalAmount += (room?.pricePerNight ?? 0) * nights;
  }

  const booking = await db.booking.create({
    data: {
      type: d.type as any,
      guests: d.guests,
      travelDate: d.travelDate ? new Date(d.travelDate) : undefined,
      checkIn: d.checkIn ? new Date(d.checkIn) : undefined,
      checkOut: d.checkOut ? new Date(d.checkOut) : undefined,
      totalAmount,
      currency: d.currency,
      notes: d.notes,
      customerId: customer.id,
      tourId: d.tourId,
      hotelId: d.hotelId,
      roomId: d.roomId,
    },
  });

  return NextResponse.json({ data: booking }, { status: 201 });
}
