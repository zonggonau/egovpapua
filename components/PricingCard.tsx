"use client";
import LeadForm from "./LeadForm";
import { useState } from "react";

type Props = {
  title: string;
  subtitle?: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  limitations?: string[];
  included?: string[];
  cta: string;
  pkg: "STANDARD" | "PROFESSIONAL" | "CUSTOM";
  featured?: boolean;
};

export default function PricingCard({ title, subtitle, price, period, description, features, limitations, included, cta, pkg, featured }: Props) {
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  
  return (
    <>
    <div className={`group relative rounded-3xl p-[2px] ${
      featured 
        ? "bg-gradient-to-br from-sky-600/70 to-cyan-400/50 shadow-2xl shadow-sky-500/30 dark:shadow-sky-500/15 animate-glow-pulse" 
        : "bg-gradient-to-br from-zinc-200/70 to-zinc-200/20 dark:from-zinc-800/70 dark:to-zinc-800/20"
    } transition-all duration-500 hover:shadow-3xl hover:scale-[1.02] animate-scale-in overflow-hidden`}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400/0 via-cyan-300/0 to-sky-400/0 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-700" />
      
      <div className="relative rounded-3xl h-full w-full glass-card dark:glass-card-dark p-6 md:p-8 flex flex-col">
        {featured && (
          <span className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white text-xs font-bold px-4 py-1.5 mb-4 w-fit shadow-lg animate-float">
            ⭐ Paling Populer
          </span>
        )}
        
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors duration-300">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{subtitle}</p>
          )}
          <div className="mt-4">
            <p className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500 animate-gradient">
              {price}
            </p>
            {period && (
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                {period === 'one-time' ? 'Pembayaran satu kali' : 'Berdasarkan proyek'}
              </p>
            )}
          </div>
        </div>

        {/* Description */}
        {description && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
            {description}
          </p>
        )}
        
        {/* Features List */}
        <div className="mb-6 flex-grow">
          <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
            <svg className="h-4 w-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Fitur Utama
          </h4>
          <ul className="text-sm text-zinc-700 dark:text-zinc-300 space-y-3 max-h-[300px] overflow-y-auto pr-2">
            {features.slice(0, showDetails ? undefined : 6).map((f, i) => (
              <li 
                key={f} 
                className="flex items-start gap-2"
              >
                <span className="flex-shrink-0 mt-0.5 h-4 w-4 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
                  <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="leading-relaxed text-xs">{f}</span>
              </li>
            ))}
          </ul>
          
          {features.length > 6 && !showDetails && (
            <button
              onClick={() => setShowDetails(true)}
              className="mt-3 text-xs text-sky-600 dark:text-sky-400 hover:underline font-medium"
            >
              Lihat semua fitur ({features.length}) →
            </button>
          )}
        </div>

        {/* Limitations (shown when details expanded) */}
        {showDetails && limitations && limitations.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
              <svg className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Catatan
            </h4>
            <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
              {limitations.map((l) => (
                <li key={l} className="flex items-start gap-2">
                  <span className="text-amber-500">•</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Included (shown when details expanded) */}
        {showDetails && included && included.length > 0 && (
          <div className="mb-6 glass dark:glass-dark rounded-2xl p-4">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-3 flex items-center gap-2">
              <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
              Bonus & Support
            </h4>
            <ul className="text-xs text-zinc-700 dark:text-zinc-300 space-y-2">
              {included.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <span className="text-green-500">✓</span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {showDetails && (
          <button
            onClick={() => setShowDetails(false)}
            className="mb-6 text-xs text-zinc-500 hover:text-sky-600 dark:hover:text-sky-400 font-medium"
          >
            ← Sembunyikan detail
          </button>
        )}
        
        <button
          onClick={() => setOpen(true)}
          className="group/btn relative mt-auto rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-6 py-3.5 text-sm font-bold shadow-lg shadow-sky-500/30 hover:shadow-2xl hover:shadow-sky-500/50 transition-all duration-300 overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {cta}
            <svg className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-sky-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
        </button>
      </div>
    </div>

    {/* Modal - Outside card container */}
    {open && (
      <div className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in-up" onClick={() => setOpen(false)}>
        <div className="w-full max-w-2xl rounded-3xl p-[3px] bg-gradient-to-br from-sky-600/70 to-cyan-400/50 shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
          <div className="rounded-3xl bg-white p-10 md:p-12 relative overflow-hidden">
            {/* Modal Background Decoration */}
            <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 h-32 w-32 bg-gradient-to-tr from-cyan-400/20 to-sky-300/20 blur-3xl rounded-full" />
            
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                  Tertarik paket {title}?
                </h4>
                <button 
                  onClick={() => setOpen(false)} 
                  className="h-10 w-10 rounded-full bg-zinc-100 hover:bg-zinc-200 hover:scale-110 flex items-center justify-center transition-all duration-300 group"
                  aria-label="Close"
                >
                  <svg className="h-5 w-5 text-zinc-700 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <LeadForm defaultPkg={pkg} onSubmitted={() => setOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    )}
    </>
  );
}
