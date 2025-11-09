import Image from "next/image";
import Link from "next/link";
import Team from "@/components/Team";

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
          <div className="absolute top-0 left-0 w-full h-full opacity-30 dark:opacity-20">
            <div className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-sky-500/60 to-cyan-400/40 blur-3xl animate-float" />
            <div className="absolute -bottom-40 -right-24 h-[560px] w-[560px] rounded-full bg-gradient-to-tr from-cyan-500/50 to-sky-400/30 blur-3xl animate-float-slow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
          </div>
        </div>

        {/* Hero Content */}
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full glass dark:glass-dark px-4 py-2 text-xs font-medium mb-6 shadow-lg animate-scale-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r from-sky-500 to-cyan-400"></span>
              </span>
              Siap untuk Pemda & Instansi
            </span>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-sky-700 via-sky-600 to-cyan-500 dark:from-sky-400 dark:via-cyan-400 dark:to-cyan-300 animate-gradient leading-tight">
              eGov Papua
            </h1>
            
            <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 mb-8 leading-relaxed" style={{ animationDelay: "0.2s" }}>
              Jasa pembuatan website pemerintah yang modern, cepat, dan aman.
              Dibangun dengan Next.js, Postgres, dan di-hosting di Vercel.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10" style={{ animationDelay: "0.3s" }}>
              <Link href="/pricing" className="group relative rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-7 py-3.5 text-sm font-medium shadow-lg shadow-sky-500/30 hover:shadow-2xl hover:shadow-sky-500/50 hover:scale-105 transition-all duration-300 animate-glow-pulse overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Lihat Paket
                  <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-sky-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              
              <Link href="/contact" className="group rounded-full glass dark:glass-dark px-7 py-3.5 text-sm font-medium hover:scale-105 transition-all duration-300 shadow-lg">
                <span className="flex items-center gap-2">
                  Hubungi Kami
                  <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            </div>
            
            <div className="grid grid-cols-3 gap-6 stagger-children">
              <div className="text-center md:text-left glass dark:glass-dark rounded-2xl p-4 hover:scale-105 transition-transform duration-300">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500">99.9%</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Uptime</p>
              </div>
              <div className="text-center md:text-left glass dark:glass-dark rounded-2xl p-4 hover:scale-105 transition-transform duration-300">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500">SEO</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Optimized</p>
              </div>
              <div className="text-center md:text-left glass dark:glass-dark rounded-2xl p-4 hover:scale-105 transition-transform duration-300">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-600 to-cyan-500">Fast</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Web Vitals</p>
              </div>
            </div>
          </div>
          
          <div className="relative animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <div className="relative aspect-video rounded-3xl p-[2px] bg-gradient-to-br from-sky-600/60 to-cyan-400/40 shadow-2xl animate-float-slow">
              <div className="h-full w-full rounded-3xl glass-card dark:glass-card-dark flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-100/30 to-cyan-100/20 dark:from-sky-900/30 dark:to-cyan-900/20 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-10 left-10 h-20 w-20 rounded-full bg-sky-400/20 blur-2xl animate-pulse" />
                  <div className="absolute bottom-10 right-10 h-24 w-24 rounded-full bg-cyan-400/20 blur-2xl animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
                <div className="relative z-10 opacity-90 group-hover:scale-110 transition-transform duration-500">
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500 mb-2">
                      Next.js
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      React Framework
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 h-24 w-24 rounded-2xl glass dark:glass-dark flex items-center justify-center shadow-xl animate-float">
              <svg className="h-12 w-12 text-sky-600 dark:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            
            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-2xl glass dark:glass-dark flex items-center justify-center shadow-xl animate-float-slow">
              <svg className="h-12 w-12 text-cyan-600 dark:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative mx-auto max-w-6xl px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full glass dark:glass-dark px-4 py-2 text-xs font-medium mb-6 shadow-lg">
              <svg className="h-4 w-4 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Tentang Kami
            </span>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
              eGov Papua
            </h2>
            
            <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
              Kami adalah tim developer lokal Papua yang berdedikasi untuk memajukan digitalisasi pemerintahan di tanah Papua. Dengan pengalaman lebih dari 5 tahun dalam pengembangan web, kami memahami kebutuhan khusus instansi pemerintah daerah.
            </p>
            
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
              Dibangun dengan teknologi modern seperti Next.js, PostgreSQL, dan hosting di Vercel, kami menghadirkan solusi e-government yang cepat, aman, dan mudah dikelola. Setiap proyek kami dirancang dengan mempertimbangkan kebutuhan unik pemerintahan di Papua.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="glass dark:glass-dark rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300">
                <p className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">5+</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Tahun</p>
              </div>
              <div className="glass dark:glass-dark rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300">
                <p className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">25+</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Proyek</p>
              </div>
              <div className="glass dark:glass-dark rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300">
                <p className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">15+</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">Instansi</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/portfolio" 
                className="group inline-flex items-center gap-2 rounded-full glass dark:glass-dark px-6 py-3 text-sm font-medium hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <span className="flex items-center gap-2">
                  Lihat Portfolio
                  <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              
              <Link 
                href="/contact" 
                className="group inline-flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300"
              >
                <span className="flex items-center gap-2">
                  Hubungi Kami
                  <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          {/* Right Content - Values */}
          <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="group glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">Inovasi</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Menghadirkan teknologi terkini untuk solusi e-government yang modern dan efisien.</p>
                </div>
              </div>
            </div>

            <div className="group glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-400 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">Lokal Papua</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Tim lokal yang memahami budaya dan kebutuhan spesifik pemerintahan Papua.</p>
                </div>
              </div>
            </div>

            <div className="group glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">Terpercaya</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Dipercaya oleh 15+ instansi pemerintah dengan track record 99.9% uptime.</p>
                </div>
              </div>
            </div>

            <div className="group glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-400 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-zinc-900 dark:text-zinc-100">Support 24/7</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Dukungan teknis dan maintenance berkelanjutan untuk kelancaran operasional.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-20">
        {/* Section Background */}
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-sky-400/10 to-cyan-300/10 blur-3xl" />
        </div>

        <div className="text-center mb-16 animate-fade-in-down">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Mengapa eGov Papua?
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
            Solusi terpercaya untuk digitalisasi pemerintahan dengan teknologi terkini
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 stagger-children">
          <div className="group relative rounded-3xl glass-card dark:glass-card-dark p-8 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20 dark:hover:shadow-sky-500/10 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center mb-6 shadow-xl shadow-sky-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              
              <h3 className="font-bold text-xl mb-3 text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                Teknologi Modern
              </h3>
              
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Stack Next.js 16, Tailwind CSS v4, dan PostgreSQL untuk performa maksimal dan skalabilitas tinggi.
              </p>
              
              <div className="mt-6 flex items-center gap-2 text-xs text-sky-600 dark:text-sky-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span>Pelajari lebih lanjut</span>
                <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="group relative rounded-3xl glass-card dark:glass-card-dark p-8 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 dark:hover:shadow-cyan-500/10 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-400 flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              
              <h3 className="font-bold text-xl mb-3 text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                Keamanan & Kepatuhan
              </h3>
              
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Praktik keamanan terbaik dan siap integrasi SSO/LDAP untuk autentikasi instansi pemerintahan.
              </p>
              
              <div className="mt-6 flex items-center gap-2 text-xs text-cyan-600 dark:text-cyan-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span>Pelajari lebih lanjut</span>
                <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="group relative rounded-3xl glass-card dark:glass-card-dark p-8 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20 dark:hover:shadow-sky-500/10 transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center mb-6 shadow-xl shadow-sky-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              
              <h3 className="font-bold text-xl mb-3 text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                Brand Papua
              </h3>
              
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Dikembangkan oleh tim lokal Papua dengan pemahaman mendalam tentang kebutuhan pemerintahan daerah.
              </p>
              
              <div className="mt-6 flex items-center gap-2 text-xs text-sky-600 dark:text-sky-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span>Pelajari lebih lanjut</span>
                <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <Team />
    </div>
  );
}
