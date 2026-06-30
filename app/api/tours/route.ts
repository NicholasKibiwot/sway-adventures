import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/tours — list active tours
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");

  const tours = await db.tour.findMany({
    where: {
      isActive: true,
      ...(category ? { category: category as any } : {}),
      ...(featured === "true" ? { isFeatured: true } : {}),
    },
    include: { images: true, itineraries: true, inclusions: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ data: tours });
}
