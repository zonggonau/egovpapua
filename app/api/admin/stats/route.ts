import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get total leads
    const totalLeads = await prisma.lead.count();

    // Get new leads (status NEW)
    const newLeads = await prisma.lead.count({
      where: { status: "NEW" }
    });

    // Get total portfolio
    const totalPortfolio = await prisma.portfolio.count();

    // Calculate conversion rate (WON / TOTAL * 100)
    const wonLeads = await prisma.lead.count({
      where: { status: "WON" }
    });
    const conversionRate = totalLeads > 0 ? Math.round((wonLeads / totalLeads) * 100) : 0;

    return NextResponse.json({
      totalLeads,
      newLeads,
      totalPortfolio,
      conversionRate,
    });
  } catch (error) {
    console.error("Stats API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
