import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/hotels/:slug
export async function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const hotel = await db.hotel.findUnique({
    where: { slug: params.slug, isActive: true },
    include: { images: true, rooms: true },
  });
  if (!hotel) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ data: hotel });
}
