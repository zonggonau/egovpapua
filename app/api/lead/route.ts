import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, phone, pkg, message } = data || {};

    if (!name || !email || !pkg) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const created = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        pkg,
        message,
      },
    });

    return NextResponse.json({ id: created.id }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Failed to create lead" }, { status: 500 });
  }
}
