import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Check if DATABASE_URL is set
    if (!process.env.DATABASE_URL) {
      console.error("DATABASE_URL is not set in environment variables");
      return NextResponse.json(
        { 
          error: "Database configuration error",
          message: "DATABASE_URL environment variable is not configured",
          details: "Please set DATABASE_URL in your .env file"
        },
        { status: 500 }
      );
    }

    // Test database connection first
    await prisma.$connect();
    console.log("Database connected successfully");

    const blogs = await prisma.blog.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverImage: true,
        author: true,
        featured: true,
        tags: true,
        readTime: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    console.log(`Successfully fetched ${blogs.length} blogs`);
    return NextResponse.json(blogs);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    const errorStack = error instanceof Error ? error.stack : undefined;
    const errorName = error instanceof Error ? error.name : "UnknownError";
    
    console.error("=== Blog API Error ===");
    console.error("Error name:", errorName);
    console.error("Error message:", errorMessage);
    console.error("Error stack:", errorStack);
    console.error("Full error object:", error);
    console.error("DATABASE_URL exists:", !!process.env.DATABASE_URL);
    
    return NextResponse.json(
      { 
        error: "Failed to fetch blogs",
        message: errorMessage,
        errorType: errorName,
        details: process.env.NODE_ENV === "development" ? {
          stack: errorStack,
          databaseConfigured: !!process.env.DATABASE_URL
        } : undefined
      },
      { status: 500 }
    );
  }
}
