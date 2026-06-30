import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/tours/:slug
export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const tour = await db.tour.findUnique({
    where: { slug: params.slug, isActive: true },
    include: {
      images: true,
      itineraries: { orderBy: { dayNumber: "asc" } },
      inclusions: true,
      partnerHotels: { include: { hotel: { include: { images: true, rooms: true } } } },
    },
  });

  if (!tour) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: tour });
}
