import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const blog = await prisma.blog.findUnique({
      where: { id: parseInt(id) },
    });

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Error fetching blog:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { title, slug, excerpt, content, coverImage, author, published, featured, tags, readTime, publishedAt } = body;

    if (!title || !slug || !content || !author) {
      return NextResponse.json(
        { error: "Title, slug, content, and author are required" },
        { status: 400 }
      );
    }

    // Check if slug already exists for another blog
    const existingBlog = await prisma.blog.findFirst({
      where: { 
        slug,
        NOT: { id: parseInt(id) }
      },
    });

    if (existingBlog) {
      return NextResponse.json(
        { error: "Blog with this slug already exists" },
        { status: 400 }
      );
    }

    // Get current blog to check if published status is changing
    const currentBlog = await prisma.blog.findUnique({
      where: { id: parseInt(id) },
      select: { published: true, publishedAt: true }
    });

    let finalPublishedAt: Date | null = null;
    
    // Handle publishedAt from form or auto-generate
    if (publishedAt) {
      finalPublishedAt = new Date(publishedAt);
    } else if (published && currentBlog && !currentBlog.published) {
      finalPublishedAt = new Date();
    } else if (currentBlog) {
      // Keep existing publishedAt if already published, clear if unpublished
      finalPublishedAt = published ? (currentBlog.publishedAt || new Date()) : null;
    }

    const blog = await prisma.blog.update({
      where: { id: parseInt(id) },
      data: {
        title,
        slug,
        excerpt,
        content,
        coverImage,
        author,
        published,
        featured,
        tags,
        readTime,
        publishedAt: finalPublishedAt,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Error updating blog:", error);
    return NextResponse.json(
      { error: "Failed to update blog" },
      { status: 500 }
    );
  }
}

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
    const blog = await prisma.blog.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Error deleting blog:", error);
    return NextResponse.json(
      { error: "Failed to delete blog" },
      { status: 500 }
    );
  }
}
