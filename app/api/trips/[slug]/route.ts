import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/trips/[slug]
export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const trip = await db.trip.findUnique({
      where: { slug: params.slug },
      include: {
        destination: true,
        images: { orderBy: { sortOrder: "asc" } },
        itineraries: { orderBy: { dayNumber: "asc" } },
        inclusions: true,
        dates: {
          orderBy: { startDate: "asc" },
          where: { startDate: { gte: new Date() } } // only upcoming dates
        },
        stayOptions: {
          include: {
            partnerStay: {
              include: {
                images: { orderBy: { sortOrder: "asc" } }
              }
            }
          }
        }
      }
    });

    if (!trip) {
      return NextResponse.json({ error: "Trip not found" }, { status: 404 });
    }

    return NextResponse.json({ data: trip });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
