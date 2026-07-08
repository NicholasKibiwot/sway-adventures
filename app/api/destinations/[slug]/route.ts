import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/destinations/[slug]
export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const destination = await db.destination.findUnique({
      where: { slug: params.slug },
      include: {
        trips: {
          where: { isActive: true },
          include: { images: true },
        },
        partnerStays: {
          where: { isActive: true },
          include: { images: true },
        },
      },
    });

    if (!destination) {
      return NextResponse.json({ error: "Destination not found" }, { status: 404 });
    }

    return NextResponse.json({ data: destination });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
