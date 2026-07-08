import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/destinations - list destinations
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const featured = searchParams.get("featured");

    const destinations = await db.destination.findMany({
      where: {
        ...(featured === "true" ? { isFeatured: true } : {}),
      },
      include: {
        _count: {
          select: { trips: true },
        },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ data: destinations });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/destinations - create destination
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, slug, region, summary, heroImage, bestMonths, tripTypes, isFeatured } = body;

    if (!name || !slug || !region || !summary || !heroImage) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const destination = await db.destination.create({
      data: {
        name,
        slug,
        region,
        summary,
        heroImage,
        bestMonths: bestMonths || [],
        tripTypes: tripTypes || [],
        isFeatured: !!isFeatured,
      },
    });

    return NextResponse.json({ data: destination }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
