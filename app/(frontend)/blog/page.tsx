"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  author: string;
  featured: boolean;
  tags: string[];
  readTime: number | null;
  createdAt: string;
  updatedAt: string;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [featuredBlog, setFeaturedBlog] = useState<Blog | null>(null);
  const [regularBlogs, setRegularBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await fetch("/api/blog");
      
      if (!response.ok) {
        // Try to get error details from response
        const errorData = await response.json().catch(() => ({}));
        console.error("=== API Error Response ===");
        console.error("Status:", response.status);
        console.error("Error Details:", errorData);
        
        if (errorData.error) {
          console.error("Error:", errorData.error);
        }
        if (errorData.message) {
          console.error("Message:", errorData.message);
        }
        if (errorData.errorType) {
          console.error("Error Type:", errorData.errorType);
        }
        if (errorData.details) {
          console.error("Additional Details:", errorData.details);
        }
        
        throw new Error(`API Error: ${errorData.message || errorData.error || `HTTP ${response.status}`}`);
      }
      
      const data = await response.json();
      
      // Check if data is an array, if not handle the error case
      if (!Array.isArray(data)) {
        console.error("Expected array but received:", data);
        // If it's an error object, log it
        if (data.error) {
          console.error("Server error:", data.error);
          if (data.message) {
            console.error("Error message:", data.message);
          }
        }
        // Handle error response or unexpected data structure
        setBlogs([]);
        setFeaturedBlog(null);
        setRegularBlogs([]);
        return;
      }
      
      const featured = data.find((blog: Blog) => blog.featured);
      const regular = data.filter((blog: Blog) => !blog.featured);
      
      setBlogs(data);
      setFeaturedBlog(featured || null);
      setRegularBlogs(regular);
    } catch (error) {
      console.error("=== Error Fetching Blogs ===");
      console.error("Error:", error);
      console.error("Error message:", error instanceof Error ? error.message : String(error));
      // Set empty state on error
      setBlogs([]);
      setFeaturedBlog(null);
      setRegularBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-zinc-900 mb-6">
            Blog
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
              {" "}eGov Papua
            </span>
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Temukan informasi terbaru tentang teknologi, pengembangan website pemerintah, dan solusi digital untuk instansi Anda.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {blogs.length === 0 ? (
          <div className="text-center py-20">
            <svg className="h-16 w-16 text-zinc-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <h3 className="text-xl font-medium text-zinc-900 mb-2">Belum ada artikel</h3>
            <p className="text-zinc-600">Artikel akan segera tersedia. Kunjungi kembali nanti!</p>
          </div>
        ) : (
          <>
            {/* Featured Blog */}
            {featuredBlog && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-zinc-900 mb-6">Artikel Unggulan</h2>
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  {featuredBlog.coverImage && (
                    <div className="h-64 md:h-80 overflow-hidden">
                      <img
                        src={featuredBlog.coverImage ? `/api${featuredBlog.coverImage}` : ''}
                        alt={featuredBlog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium">
                        Unggulan
                      </span>
                      <span className="text-sm text-zinc-500">
                        {formatDate(featuredBlog.createdAt)}
                      </span>
                      {featuredBlog.readTime && (
                        <span className="text-sm text-zinc-500">
                          {featuredBlog.readTime} menit baca
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-zinc-900 mb-3">
                      {featuredBlog.title}
                    </h3>
                    <p className="text-zinc-600 mb-4 line-clamp-3">
                      {featuredBlog.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-zinc-500">Oleh {featuredBlog.author}</p>
                      <Link
                        href={`/blog/${featuredBlog.slug}`}
                        className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-medium"
                      >
                        Baca Selengkapnya
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Regular Blogs Grid */}
            {regularBlogs.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 mb-6">Artikel Terbaru</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularBlogs.map((blog) => (
                    <div key={blog.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                      {blog.coverImage && (
                        <div className="h-48 overflow-hidden">
                          <img
                            src={blog.coverImage ? `/api${blog.coverImage}` : ''}
                            alt={blog.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-xs text-zinc-500">
                            {formatDate(blog.createdAt)}
                          </span>
                          {blog.readTime && (
                            <span className="text-xs text-zinc-500">
                              • {blog.readTime} menit
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-zinc-900 mb-2 line-clamp-2">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-zinc-600 mb-4 line-clamp-3">
                          {blog.excerpt}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {blog.tags.slice(0, 3).map((tag, idx) => (
                            <span key={idx} className="px-2 py-1 rounded-full bg-sky-100 text-sky-700 text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-zinc-500">{blog.author}</p>
                          <Link
                            href={`/blog/${blog.slug}`}
                            className="text-sky-600 hover:text-sky-700 font-medium text-sm"
                          >
                            Baca →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
