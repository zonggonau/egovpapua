"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface PortfolioItem {
  id: number;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  featured: boolean;
  stats?: {
    pages: string;
    users: string;
    uptime: string;
  };
}

export default function PortfolioPage() {
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  const fetchPortfolioItems = async () => {
    try {
      const response = await fetch('/api/portfolio');
      if (response.ok) {
        const data = await response.json();
        // Add sample stats to each item
        const itemsWithStats = data.map((item: PortfolioItem, index: number) => ({
          ...item,
          stats: {
            pages: `${Math.floor(Math.random() * 30) + 10}+`,
            users: `${Math.floor(Math.random() * 20) + 1}K+`,
            uptime: "99.9%"
          }
        }));
        setPortfolioItems(itemsWithStats);
      }
    } catch (error) {
      console.error('Error fetching portfolio items:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-sky-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-600">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-sky-600/50 to-cyan-400/30 blur-3xl animate-float" />
        <div className="absolute -bottom-28 -right-20 h-[560px] w-[560px] rounded-full bg-gradient-to-tr from-cyan-500/40 to-sky-400/20 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
      </div>
      
      <div className="mx-auto max-w-6xl px-4 py-20">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in-down">
          <span className="inline-flex items-center gap-2 rounded-full glass dark:glass-dark px-4 py-2 text-xs font-medium mb-6 shadow-lg animate-scale-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r from-sky-500 to-cyan-400"></span>
            </span>
            Karya Kami untuk Papua
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Portfolio Proyek
          </h1>
          
          <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Berbagai proyek website pemerintah yang telah kami kerjakan dengan teknologi modern dan standar keamanan tinggi.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 stagger-children">
          <div className="glass-card dark:glass-card-dark rounded-3xl p-6 text-center hover:scale-105 transition-all duration-300">
            <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500 mb-2">25+</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Proyek Selesai</p>
          </div>
          <div className="glass-card dark:glass-card-dark rounded-3xl p-6 text-center hover:scale-105 transition-all duration-300">
            <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500 mb-2">15+</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Instansi</p>
          </div>
          <div className="glass-card dark:glass-card-dark rounded-3xl p-6 text-center hover:scale-105 transition-all duration-300">
            <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500 mb-2">99.9%</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Avg Uptime</p>
          </div>
          <div className="glass-card dark:glass-card-dark rounded-3xl p-6 text-center hover:scale-105 transition-all duration-300">
            <p className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500 mb-2">50K+</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Total Users</p>
          </div>
        </div>
        
        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {portfolioItems.map((item, index) => (
            <div 
              key={item.id}
              className="group relative rounded-3xl glass-card dark:glass-card-dark p-6 hover:scale-105 transition-all duration-500 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                {/* Project Image */}
                <div className="relative aspect-video rounded-2xl bg-gradient-to-br from-sky-100/50 to-cyan-100/30 dark:from-sky-900/50 dark:to-cyan-900/30 mb-4 overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-400/10 to-cyan-400/10 animate-pulse" />
                  {item.image ? (
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      width={100} 
                      height={30} 
                      className="opacity-60 dark:invert relative z-10"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center z-10">
                      <svg className="h-12 w-12 text-sky-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6" />
                      </svg>
                      <span className="text-xs text-sky-500 font-medium">No Image</span>
                    </div>
                  )}
                </div>
                
                {/* Category Badge */}
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-sky-600/20 to-cyan-500/20 text-sky-700 dark:text-sky-300 mb-3">
                  {item.category}
                </span>
                
                {/* Title & Client */}
                <h3 className="text-xl font-bold mb-1 text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-sky-600 dark:text-sky-400 font-medium mb-3">{item.client}</p>
                
                {/* Description */}
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {item.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 rounded-lg text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <div className="text-center">
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-1">Pages</p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{item.stats?.pages || '25+'}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-1">Users</p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{item.stats?.users || '10K+'}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 mb-1">Uptime</p>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{item.stats?.uptime || '99.9%'}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="relative rounded-3xl glass-card dark:glass-card-dark p-10 text-center overflow-hidden animate-scale-in">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 h-40 w-40 bg-gradient-to-tr from-cyan-400/20 to-sky-300/20 blur-3xl rounded-full" />
          
          <div className="relative">
            <h2 className="text-3xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
              Tertarik Bekerja Sama?
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-6">
              Mari wujudkan website pemerintah yang modern, aman, dan mudah digunakan untuk instansi Anda.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Link 
                href="/pricing" 
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-8 py-4 text-sm font-bold shadow-2xl shadow-sky-500/40 hover:shadow-3xl hover:shadow-sky-500/60 hover:scale-105 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Lihat Paket
                  <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-sky-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              
              <Link 
                href="/contact" 
                className="group inline-flex items-center gap-2 rounded-full glass dark:glass-dark px-8 py-4 text-sm font-bold hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <span className="flex items-center gap-2">
                  Konsultasi
                  <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
