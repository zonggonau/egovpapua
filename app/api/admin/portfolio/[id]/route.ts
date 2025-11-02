import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Update portfolio
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();
    const { id } = await params;
    const portfolioId = parseInt(id);

    const portfolio = await prisma.portfolio.update({
      where: { id: portfolioId },
      data: {
        title: data.title,
        client: data.client,
        category: data.category,
        description: data.description,
        image: data.image,
        tags: data.tags,
        featured: data.featured,
      },
    });

    return NextResponse.json(portfolio);
  } catch (error) {
    console.error("Update Portfolio Error:", error);
    return NextResponse.json(
      { error: "Failed to update portfolio" },
      { status: 500 }
    );
  }
}

// Delete portfolio
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const portfolioId = parseInt(id);

    await prisma.portfolio.delete({
      where: { id: portfolioId },
    });

    return NextResponse.json({ message: "Portfolio deleted successfully" });
  } catch (error) {
    console.error("Delete Portfolio Error:", error);
    return NextResponse.json(
      { error: "Failed to delete portfolio" },
      { status: 500 }
    );
  }
}
