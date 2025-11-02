import PricingCard from "@/components/PricingCard";

const packages = [
  {
    title: "Standar",
    subtitle: "Untuk website informasi dasar",
    price: "Rp 7.500.000",
    period: "one-time",
    description: "Cocok untuk kecamatan, kelurahan, atau dinas dengan kebutuhan website informasi sederhana.",
    features: [
      "Landing page modern & responsif",
      "Halaman profil & visi misi",
      "Halaman layanan (5 halaman)",
      "Galeri foto (maksimal 50 foto)",
      "Form kontak & integrasi email",
      "Admin panel sederhana",
      "Hosting Vercel (1 tahun gratis)",
      "SSL Certificate & Security",
      "Google Analytics integration",
      "Mobile optimized",
    ],
    limitations: [
      "Maksimal 10 halaman konten",
      "Update konten oleh admin sendiri",
      "Support via email (response 2x24 jam)",
    ],
    included: [
      "Free domain .go.id assistance",
      "Training penggunaan admin panel",
      "1 bulan maintenance gratis",
    ],
    cta: "Pilih Standar",
    pkg: "STANDARD" as const,
  },
  {
    title: "Profesional",
    subtitle: "Untuk portal pemerintah lengkap",
    price: "Rp 17.500.000",
    period: "one-time",
    description: "Ideal untuk dinas, badan, atau instansi dengan kebutuhan fitur e-government yang lebih kompleks.",
    features: [
      "Desain kustom premium & modern",
      "Multi-halaman unlimited",
      "Sistem berita & artikel",
      "Manajemen dokumen publik (PPID)",
      "Galeri foto & video unlimited",
      "Form kontak multi-level",
      "Admin panel advanced",
      "Hosting Vercel (1 tahun gratis)",
      "SSL Certificate & Advanced Security",
      "SEO optimization advanced",
      "Google Analytics & Tag Manager",
      "Social media integration",
      "Live chat widget",
      "Newsletter system",
      "Multi-language ready",
    ],
    limitations: [
      "Update konten oleh admin sendiri",
      "Support via email & WhatsApp (response 1x24 jam)",
    ],
    included: [
      "Free domain .go.id assistance",
      "Training lengkap (online/offline)",
      "3 bulan maintenance gratis",
      "Content upload assistance (50 konten)",
      "Google My Business setup",
    ],
    cta: "Pilih Profesional",
    pkg: "PROFESSIONAL" as const,
    featured: true,
  },
  {
    title: "Custom",
    subtitle: "Solusi enterprise pemerintahan",
    price: "Mulai Rp 35jt",
    period: "project-based",
    description: "Untuk pemda, kementerian, atau instansi besar yang memerlukan sistem e-government kompleks dan terintegrasi.",
    features: [
      "Desain & fitur fully customizable",
      "Sistem manajemen konten enterprise",
      "Dashboard analytics & reporting",
      "Integrasi SSO/LDAP",
      "Integrasi API eksternal",
      "Database PostgreSQL dedicated",
      "Multi-user role management",
      "Workflow automation",
      "Document management system",
      "E-signature integration ready",
      "Perizinan/layanan online",
      "Payment gateway integration",
      "Mobile apps ready",
      "Hosting scalable & redundant",
      "Advanced security & penetration test",
      "Load balancer & CDN",
    ],
    limitations: [
      "Harga disesuaikan kompleksitas",
      "Timeline berdasarkan scope",
    ],
    included: [
      "Free domain & email corporate",
      "Training extensive (on-site available)",
      "6 bulan maintenance gratis",
      "Dedicated project manager",
      "24/7 priority support",
      "Dokumentasi lengkap",
      "Source code ownership",
      "Regular backup & disaster recovery",
    ],
    cta: "Diskusikan Kebutuhan",
    pkg: "CUSTOM" as const,
  },
];

export default function PricingPage() {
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
            Paket Terbaik untuk Pemerintahan
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Paket eGov Papua
          </h1>
          
          <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Pilih paket yang sesuai dengan kebutuhan digitalisasi pemerintah Anda. Semua paket sudah termasuk hosting Vercel yang handal dan performa tinggi.
          </p>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3 mb-16 stagger-children">
          {packages.map((p) => (
            <PricingCard key={p.title} {...p} />
          ))}
        </div>
        
        {/* FAQ Section */}
        <div className="mb-16 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
              Pertanyaan Umum
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Informasi yang sering ditanyakan tentang layanan kami
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100 flex items-start gap-2">
                <svg className="h-6 w-6 text-sky-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Berapa lama waktu pengerjaan?</span>
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed ml-8">
                Paket Standar: 2-3 minggu. Profesional: 4-6 minggu. Custom: 6-12 minggu tergantung kompleksitas.
              </p>
            </div>

            <div className="glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100 flex items-start gap-2">
                <svg className="h-6 w-6 text-sky-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Apakah ada biaya maintenance?</span>
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed ml-8">
                Sudah termasuk maintenance gratis (1-6 bulan tergantung paket). Setelahnya Rp 500K-2jt/tahun untuk update & support.
              </p>
            </div>

            <div className="glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100 flex items-start gap-2">
                <svg className="h-6 w-6 text-sky-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Bagaimana dengan keamanan website?</span>
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed ml-8">
                Semua paket sudah termasuk SSL Certificate, security headers, dan best practices keamanan. Paket Custom termasuk penetration test.
              </p>
            </div>

            <div className="glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100 flex items-start gap-2">
                <svg className="h-6 w-6 text-sky-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Apakah bisa request custom fitur?</span>
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed ml-8">
                Ya! Paket Profesional bisa tambah fitur dengan biaya tambahan. Paket Custom fully customizable sesuai kebutuhan instansi.
              </p>
            </div>

            <div className="glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100 flex items-start gap-2">
                <svg className="h-6 w-6 text-sky-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Apakah ada training penggunaan?</span>
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed ml-8">
                Semua paket termasuk training. Standar: online 2 jam. Profesional: online/offline 4 jam. Custom: extensive training on-site.
              </p>
            </div>

            <div className="glass-card dark:glass-card-dark rounded-3xl p-6 hover:scale-105 transition-all duration-300">
              <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100 flex items-start gap-2">
                <svg className="h-6 w-6 text-sky-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span>Metode pembayaran apa saja?</span>
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed ml-8">
                Transfer bank (DP 50%, pelunasan sebelum live). Untuk instansi pemerintah bisa via SPK/kontrak dengan pembayaran bertahap.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl glass-card dark:glass-card-dark p-10 text-center overflow-hidden animate-scale-in">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 h-40 w-40 bg-gradient-to-tr from-cyan-400/20 to-sky-300/20 blur-3xl rounded-full" />
          
          <div className="relative">
            <div className="mb-6">
              <div className="inline-flex h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 items-center justify-center mb-4 shadow-xl animate-float">
                <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                Masih Ada Pertanyaan?
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                Tim kami siap membantu menentukan paket yang tepat untuk kebutuhan instansi Anda. Diskusikan kebutuhan Anda dengan para ahli kami.
              </p>
            </div>
            
            <a 
              href="/contact" 
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white px-8 py-4 text-sm font-bold shadow-2xl shadow-sky-500/40 hover:shadow-3xl hover:shadow-sky-500/60 hover:scale-105 transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Hubungi Kami Sekarang
                <svg className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-sky-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
