import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/testimonials
export async function GET() {
  const testimonials = await db.testimonial.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    take: 12,
  });
  return NextResponse.json({ data: testimonials });
}
