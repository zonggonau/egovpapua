import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const portfolioItems = await prisma.portfolio.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(portfolioItems);
  } catch (error) {
    console.error("Error fetching portfolio items:", error);
    return NextResponse.json(
      { error: "Failed to fetch portfolio items" },
      { status: 500 }
    );
  }
}
