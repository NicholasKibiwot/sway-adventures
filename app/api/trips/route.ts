import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/trips - list trips with dynamic filters
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const destination = searchParams.get("destination"); // destination slug
    const tripType = searchParams.get("tripType"); // Coast, Mountains, Wildlife, etc.
    const duration = searchParams.get("duration"); // e.g. "1-3", "4-7", "8+"
    const budget = searchParams.get("budget"); // max basePrice
    const travelMonth = searchParams.get("travelMonth"); // e.g. "August"
    const groupSize = searchParams.get("groupSize"); // number of guests
    const includesStay = searchParams.get("includesStay"); // "true", "false"
    const query = searchParams.get("query"); // search keywords
    const featured = searchParams.get("featured");

    // Build Prisma query clauses
    const whereClause: any = { isActive: true };

    if (featured === "true") {
      whereClause.isFeatured = true;
    }

    if (destination && destination !== "all") {
      whereClause.destination = {
        OR: [
          { slug: destination },
          { id: destination },
          { name: { contains: destination, mode: "insensitive" } }
        ]
      };
    }

    if (tripType && tripType !== "all") {
      whereClause.tripType = tripType;
    }

    if (duration && duration !== "all") {
      if (duration === "1-3") {
        whereClause.durationDays = { gte: 1, lte: 3 };
      } else if (duration === "4-7") {
        whereClause.durationDays = { gte: 4, lte: 7 };
      } else if (duration === "8+") {
        whereClause.durationDays = { gte: 8 };
      } else {
        const parsed = parseInt(duration);
        if (!isNaN(parsed)) {
          whereClause.durationDays = parsed;
        }
      }
    }

    if (budget && budget !== "all") {
      const maxBudget = parseInt(budget);
      if (!isNaN(maxBudget)) {
        whereClause.basePrice = { lte: maxBudget };
      }
    }

    if (groupSize) {
      const size = parseInt(groupSize);
      if (!isNaN(size)) {
        whereClause.groupSizeMin = { lte: size };
        whereClause.groupSizeMax = { gte: size };
      }
    }

    if (includesStay && includesStay !== "all") {
      if (includesStay === "true") {
        whereClause.stayOptions = {
          some: { isIncluded: true }
        };
      } else if (includesStay === "optional") {
        whereClause.stayOptions = {
          some: { isOptional: true }
        };
      } else if (includesStay === "false") {
        whereClause.stayOptions = {
          none: { isIncluded: true }
        };
      }
    }

    if (query) {
      whereClause.OR = [
        { title: { contains: query, mode: "insensitive" } },
        { summary: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
        { destination: { name: { contains: query, mode: "insensitive" } } }
      ];
    }

    // Filter by travelMonth
    if (travelMonth && travelMonth !== "all") {
      // Find trips where the destination lists this month as a best month, OR
      // there are scheduled trip dates in this month
      const monthsMap: Record<string, number> = {
        january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
        july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
      };
      
      const targetMonthIndex = monthsMap[travelMonth.toLowerCase()];
      
      if (targetMonthIndex !== undefined) {
        whereClause.OR = [
          // Destination has it as a best month
          { destination: { bestMonths: { has: travelMonth } } },
          // Scheduled dates in this month for the year 2026/2027
          {
            dates: {
              some: {
                startDate: {
                  gte: new Date(new Date().getFullYear(), targetMonthIndex, 1),
                  lt: new Date(new Date().getFullYear(), targetMonthIndex + 1, 1)
                }
              }
            }
          }
        ];
      }
    }

    const trips = await db.trip.findMany({
      where: whereClause,
      include: {
        destination: true,
        images: true,
        dates: {
          orderBy: { startDate: "asc" }
        },
        stayOptions: {
          include: {
            partnerStay: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ data: trips });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/trips - create trip
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      destinationId, title, slug, summary, description,
      durationDays, basePrice, currency, tripType, difficulty,
      groupSizeMin, groupSizeMax, isFeatured, isActive,
      images, itineraries, inclusions, dates
    } = body;

    if (!destinationId || !title || !slug || !summary || !description || !durationDays || !basePrice || !tripType || !difficulty) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const trip = await db.trip.create({
      data: {
        destinationId,
        title,
        slug,
        summary,
        description,
        durationDays: Number(durationDays),
        basePrice: Number(basePrice),
        currency: currency || "KES",
        tripType,
        difficulty,
        groupSizeMin: Number(groupSizeMin || 1),
        groupSizeMax: Number(groupSizeMax || 20),
        isFeatured: !!isFeatured,
        isActive: isActive !== false,
        images: {
          create: (images || []).map((img: any) => ({
            url: img.url,
            alt: img.alt || title,
            sortOrder: Number(img.sortOrder || 0)
          }))
        },
        itineraries: {
          create: (itineraries || []).map((it: any) => ({
            dayNumber: Number(it.dayNumber),
            title: it.title,
            details: it.details
          }))
        },
        inclusions: {
          create: (inclusions || []).map((inc: any) => ({
            label: inc.label,
            included: inc.included !== false
          }))
        },
        dates: {
          create: (dates || []).map((dt: any) => ({
            startDate: new Date(dt.startDate),
            endDate: new Date(dt.endDate),
            capacity: Number(dt.capacity || 20),
            spotsLeft: Number(dt.capacity || 20),
            priceOverride: dt.priceOverride ? Number(dt.priceOverride) : null
          }))
        }
      },
      include: {
        destination: true,
        images: true,
        itineraries: true,
        inclusions: true,
        dates: true
      }
    });

    return NextResponse.json({ data: trip }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
