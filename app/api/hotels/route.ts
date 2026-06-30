import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/hotels — list partner hotels
export async function GET() {
  const hotels = await db.hotel.findMany({
    where: { isActive: true, isPartner: true },
    include: { images: true, rooms: true },
    orderBy: { stars: "desc" },
  });
  return NextResponse.json({ data: hotels });
}
