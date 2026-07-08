import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { BookingSchema } from "@/lib/validators";

// GET /api/bookings - list bookings (for admin)
export async function GET() {
  try {
    const bookings = await db.booking.findMany({
      include: {
        customer: true,
        trip: { include: { destination: true } },
        tripDate: true,
        stayOption: { include: { partnerStay: true } },
        payment: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ data: bookings });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/bookings - create a booking
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = BookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const {
      fullName,
      phone,
      email,
      tripId,
      tripDateId,
      stayOptionId,
      bookingType,
      guests,
      notes,
      currency,
    } = parsed.data;

    // 1. Resolve Customer (upsert by email or phone)
    let customer = null;
    if (email) {
      customer = await db.customer.findUnique({ where: { email } });
    }
    if (!customer) {
      customer = await db.customer.create({
        data: {
          fullName,
          phone,
          email: email || undefined,
        },
      });
    }

    // 2. Fetch Trip & Date
    const trip = await db.trip.findUnique({ where: { id: tripId } });
    if (!trip) {
      return NextResponse.json({ error: "Trip not found" }, { status: 404 });
    }

    const tripDate = await db.tripDate.findUnique({ where: { id: tripDateId } });
    if (!tripDate) {
      return NextResponse.json({ error: "Selected date not found" }, { status: 404 });
    }

    if (tripDate.spotsLeft < guests) {
      return NextResponse.json(
        { error: `Only ${tripDate.spotsLeft} spots remaining for this date.` },
        { status: 400 }
      );
    }

    // 3. Calculate Pricing
    const baseCost = tripDate.priceOverride ?? trip.basePrice;
    let totalAmount = baseCost * guests;

    if (bookingType === "TRIP_AND_STAY" && stayOptionId) {
      const stayOption = await db.tripStayOption.findUnique({ where: { id: stayOptionId } });
      if (stayOption) {
        totalAmount += (stayOption.extraCost || 0) * guests;
      }
    }

    // 4. Create Booking
    const booking = await db.booking.create({
      data: {
        customerId: customer.id,
        tripId,
        tripDateId,
        stayOptionId: stayOptionId || undefined,
        bookingType,
        guests,
        totalAmount,
        currency,
        notes,
        status: "PENDING",
      },
      include: {
        customer: true,
        trip: true,
        tripDate: true,
      },
    });

    // 5. Decrement capacity spots
    await db.tripDate.update({
      where: { id: tripDateId },
      data: { spotsLeft: { decrement: guests } },
    });

    return NextResponse.json({ data: booking }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
