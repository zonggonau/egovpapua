"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white shadow-md transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link href="/" className="group font-bold text-lg tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-500 animate-gradient group-hover:scale-110 inline-block transition-all duration-300">
            eGov Papua
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/pricing" className="relative font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300 group">
            <span>Paket</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-600 to-cyan-500 group-hover:w-full transition-all duration-300" />
          </Link>

          <Link href="/portfolio" className="relative font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300 group">
            <span>Portfolio</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-600 to-cyan-500 group-hover:w-full transition-all duration-300" />
          </Link>
          
          <Link href="/blog" className="relative font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300 group">
            <span>Blog</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-600 to-cyan-500 group-hover:w-full transition-all duration-300" />
          </Link>
          
      

          {/* Dashboard Menu - Only show when logged in as ADMIN */}
          {session?.user?.role === "ADMIN" && (
            <Link 
              href="/admin/dashboard" 
              className="relative font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300 group"
            >
              <span>Dashboard</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-sky-600 to-cyan-500 group-hover:w-full transition-all duration-300" />
            </Link>
          )}
          
          {session?.user?.role === "ADMIN" ? (
            // Logout button for admin users
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="group relative rounded-full glass dark:glass-dark px-5 py-2 text-sm font-medium text-zinc-700 hover:text-sky-600 shadow-lg hover:shadow-sky-500/20 hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center gap-1.5">
                <span>Logout</span>
                <svg className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </span>
            </button>
          ) : (
            // Konsultasi button for non-authenticated users
            <Link href="/contact" className="group relative rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-5 py-2 text-sm font-medium shadow-lg shadow-sky-500/30 hover:shadow-xl hover:shadow-sky-500/50 hover:scale-105 transition-all duration-300 overflow-hidden">
              <span className="relative z-10 flex items-center gap-1.5">
                <span>Konsultasi</span>
                <svg className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-sky-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-zinc-100 transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white">
          <nav className="mx-auto max-w-6xl px-4 py-4 space-y-2">
            <Link 
              href="/pricing" 
              className="block font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Paket
            </Link>

            <Link 
              href="/portfolio" 
              className="block font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfolio
            </Link>
            
            <Link 
              href="/blog" 
              className="block font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            
            <Link 
              href="/template" 
              className="block font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              Thema
            </Link>

            {/* Dashboard Menu - Only show when logged in as ADMIN */}
            {session?.user?.role === "ADMIN" && (
              <Link 
                href="/admin/dashboard" 
                className="block font-medium text-zinc-700 hover:text-sky-600 px-3 py-2 rounded-lg hover:bg-sky-50 transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
            )}
            
            {session?.user?.role === "ADMIN" ? (
              // Logout button for admin users
              <button
                onClick={() => {
                  signOut({ callbackUrl: "/" });
                  setIsMenuOpen(false);
                }}
                className="w-full text-left rounded-full glass dark:glass-dark px-5 py-2 text-sm font-medium text-zinc-700 hover:text-sky-600 shadow-lg hover:shadow-sky-500/20 hover:scale-105 transition-all duration-300"
              >
                Logout
              </button>
            ) : (
              // Konsultasi button for non-authenticated users
              <Link 
                href="/contact" 
                className="group relative block rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-5 py-2 text-sm font-medium shadow-lg shadow-sky-500/30 hover:shadow-xl hover:shadow-sky-500/50 hover:scale-105 transition-all duration-300 overflow-hidden text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Konsultasi
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
