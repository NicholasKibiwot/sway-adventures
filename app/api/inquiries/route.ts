import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { InquirySchema } from "@/lib/validators";
import { Prisma } from "@prisma/client";

// POST /api/inquiries
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = InquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const inquiry = await db.inquiry.create({ data: parsed.data as Prisma.InquiryCreateInput });
  return NextResponse.json({ data: inquiry }, { status: 201 });
}

