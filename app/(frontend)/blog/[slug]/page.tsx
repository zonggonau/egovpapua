"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    email: string;
  };
}

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (!params.slug) {
        setError("Slug not found");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/blog/${params.slug}`);
        
        if (!response.ok) {
          if (response.status === 404) {
            setError("Blog post not found");
          } else {
            setError("Failed to load blog post");
          }
          setLoading(false);
          return;
        }

        const data = await response.json();
        setPost(data);
      } catch (err) {
        console.error("Error fetching blog post:", err);
        setError("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [params.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-600">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="text-center max-w-md mx-4">
          <div className="mb-8">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mx-auto mb-4">
              <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 mb-2">
              {error || "Blog Post Not Found"}
            </h1>
            <p className="text-zinc-600 mb-6">
              The blog post you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
          </div>
          
          <div className="space-y-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-medium transition-colors"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Blog
            </Link>
            
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-700 transition-colors"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Helper function to safely get author initial
  const getAuthorInitial = (author?: { name?: string }) => {
    if (!author?.name) return 'A';
    return author.name.charAt(0).toUpperCase();
  };

  // Helper function to safely get author name
  const getAuthorName = (author?: { name?: string }) => {
    return author?.name || 'Anonymous';
  };

  // Helper function to safely get author email
  const getAuthorEmail = (author?: { email?: string }) => {
    return author?.email || 'noreply@example.com';
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Featured Image */}
              {post.coverImage ? (
                <div className="aspect-video relative overflow-hidden group">
                  <img
                    src={post.coverImage ? `/api${post.coverImage}` : ''}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
  +++++++ REPLACE
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-sky-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                      Featured
                    </span>
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-gradient-to-br from-sky-100 to-cyan-100 relative overflow-hidden flex items-center justify-center group">
                  <svg className="h-16 w-16 text-sky-400 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-sky-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              )}

              <div className="p-8 md:p-12">
                <header className="mb-8">
                  <div className="flex items-center gap-3 text-sm text-zinc-500 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {getAuthorInitial(post.author)}
                        </span>
                      </div>
                      <span>{getAuthorName(post.author)}</span>
                    </div>
                    <span>•</span>
                    <time dateTime={post.publishedAt}>
                      {new Date(post.publishedAt).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      })}
                    </time>
                  </div>
                  
                  <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4 leading-tight">
                    {post.title}
                  </h1>
                  
                  <p className="text-xl text-zinc-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </header>

                <div className="prose prose-lg max-w-none">
                  <div 
                    className="text-zinc-700 leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                </div>

                <footer className="mt-12 pt-8 border-t border-zinc-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {getAuthorInitial(post.author)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-zinc-900">{getAuthorName(post.author)}</p>
                        <p className="text-sm text-zinc-500">{getAuthorEmail(post.author)}</p>
                      </div>
                    </div>
                    
                    <div className="text-sm text-zinc-500">
                      <p>Published on {new Date(post.publishedAt).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      })}</p>
                      {post.updatedAt !== post.publishedAt && (
                        <p>Updated on {new Date(post.updatedAt).toLocaleDateString("id-ID", {
                          year: "numeric",
                          month: "long",
                          day: "numeric"
                        })}</p>
                      )}
                    </div>
                  </div>
                </footer>
              </div>
            </div>

            {/* Related Posts Section */}
            <RelatedPostsSection currentPostId={post.id} />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Hashtags */}
              <HashtagSection />
              
              {/* Author Card */}
              <AuthorCard author={post.author} />
              
              {/* Share Buttons */}
              <ShareSection title={post.title} slug={post.slug} />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-medium transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}

// Related Posts Component
function RelatedPostsSection({ currentPostId }: { currentPostId: string }) {
  const [relatedPosts, setRelatedPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedPosts = async () => {
      try {
        const response = await fetch('/api/blog');
        const data = await response.json();
        // Filter out current post and limit to 3 posts
        const filtered = data.filter((post: any) => post.id !== currentPostId).slice(0, 3);
        setRelatedPosts(filtered);
      } catch (error) {
        console.error('Error fetching related posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedPosts();
  }, [currentPostId]);

  if (loading) {
    return (
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-zinc-900 mb-8">Related Articles</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-zinc-200">
              <div className="aspect-video bg-zinc-200 rounded-lg mb-4 animate-pulse"></div>
              <div className="h-4 bg-zinc-200 rounded mb-2 animate-pulse"></div>
              <div className="h-3 bg-zinc-200 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-zinc-900 mb-8">Related Articles</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {relatedPosts.map((relatedPost) => (
          <Link
            key={relatedPost.id}
            href={`/blog/${relatedPost.slug}`}
            className="group bg-white rounded-xl p-6 shadow-sm border border-zinc-200 hover:shadow-md hover:border-sky-300 transition-all duration-300"
          >
            {relatedPost.coverImage ? (
              <div className="aspect-video relative overflow-hidden rounded-lg mb-4">
                <img
                  src={relatedPost.coverImage ? `/api${relatedPost.coverImage}` : ''}
                  alt={relatedPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
  +++++++ REPLACE
              </div>
            ) : (
              <div className="aspect-video bg-gradient-to-br from-sky-100 to-cyan-100 rounded-lg mb-4 flex items-center justify-center">
                <svg className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6" />
                </svg>
              </div>
            )}
            <h3 className="font-semibold text-zinc-900 mb-2 group-hover:text-sky-600 transition-colors line-clamp-2">
              {relatedPost.title}
            </h3>
            <p className="text-sm text-zinc-600 line-clamp-2">
              {relatedPost.excerpt}
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-500 mt-3">
              <span>
                {new Date(relatedPost.publishedAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })}
              </span>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// Hashtag Section Component
function HashtagSection() {
  const hashtags = [
    '#WebDevelopment', '#GovTech', '#DigitalTransformation',
    '#WebsitePemerintah', '#eGov', '#Teknologi',
    '#Inovasi', '#PublicService', '#SmartCity'
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-zinc-200">
      <h3 className="font-semibold text-zinc-900 mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
        Trending Tags
      </h3>
      <div className="flex flex-wrap gap-2">
        {hashtags.map((tag, index) => (
          <button
            key={index}
            className="px-3 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 hover:text-sky-800 rounded-full text-sm font-medium transition-colors duration-200 border border-sky-200 hover:border-sky-300"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

// Author Card Component
function AuthorCard({ author }: { author?: { name?: string; email?: string } }) {
  const getAuthorName = (author?: { name?: string }) => {
    return author?.name || 'Anonymous';
  };

  const getAuthorEmail = (author?: { email?: string }) => {
    return author?.email || 'noreply@example.com';
  };

  const getAuthorInitial = (author?: { name?: string }) => {
    if (!author?.name) return 'A';
    return author.name.charAt(0).toUpperCase();
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-zinc-200">
      <h3 className="font-semibold text-zinc-900 mb-4">About Author</h3>
      <div className="flex flex-col items-center text-center">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center mb-3">
          <span className="text-white font-bold text-xl">
            {getAuthorInitial(author)}
          </span>
        </div>
        <h4 className="font-medium text-zinc-900 mb-1">{getAuthorName(author)}</h4>
        <p className="text-sm text-zinc-500 mb-4">{getAuthorEmail(author)}</p>
        <button className="w-full px-4 py-2 bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-700 hover:to-cyan-600 text-white rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-md">
          Follow Author
        </button>
      </div>
    </div>
  );
}

// Share Section Component
function ShareSection({ title, slug }: { title: string; slug: string }) {
  const shareUrl = `https://egovpapua.com/blog/${slug}`;
  
  const shareOptions = [
    {
      name: 'Facebook',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      color: 'hover:bg-blue-50 hover:text-blue-600 border-blue-200'
    },
    {
      name: 'Twitter',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 00-2.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-7.607 4.305 5.038 5.038 0 00-1.051.105c-.046-.562-.046-1.186-.046-1.846a6.842 6.842 0 011.063-3.636 4.735 4.735 0 01-2.168.593v.045a4.954 4.954 0 003.98 4.852 4.97 4.97 0 01-1.338.179 4.99 4.99 0 004.648 3.441A9.926 9.926 0 01.047 3.144 13.9 13.9 0 0022.07 7.81a9.733 9.733 0 01-2.861 1.051z"/>
        </svg>
      ),
      color: 'hover:bg-sky-50 hover:text-sky-600 border-sky-200'
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      color: 'hover:bg-blue-50 hover:text-blue-700 border-blue-200'
    }
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-zinc-200">
      <h3 className="font-semibold text-zinc-900 mb-4 flex items-center gap-2">
        <svg className="h-5 w-5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a9.001 9.001 0 01-7.432 0m9.032-4.026A9.001 9.001 0 0112 3c-4.474 0-8.268 3.12-9.032 7.326m0 4.026A9.001 9.001 0 0012 21c4.474 0 8.268-3.12 9.032-7.326" />
        </svg>
        Share Article
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {shareOptions.map((option, index) => (
          <button
            key={index}
            className={`p-3 rounded-lg border transition-all duration-200 ${option.color}`}
            title={option.name}
          >
            {option.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
