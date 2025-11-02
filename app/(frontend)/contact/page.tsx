import LeadForm from "@/components/LeadForm";

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-0 -left-24 h-[480px] w-[480px] rounded-full bg-gradient-to-br from-sky-600/50 to-cyan-400/30 blur-3xl animate-float" />
        <div className="absolute bottom-0 -right-20 h-[560px] w-[560px] rounded-full bg-gradient-to-tr from-cyan-500/40 to-sky-400/20 blur-3xl animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl animate-pulse" style={{ animationDuration: "4s" }} />
      </div>
      
      <div className="mx-auto max-w-3xl px-4 py-20">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-down">
          <span className="inline-flex items-center gap-2 rounded-full glass dark:glass-dark px-4 py-2 text-xs font-medium mb-6 shadow-lg animate-scale-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gradient-to-r from-sky-500 to-cyan-400"></span>
            </span>
            Kami Siap Membantu Anda
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Hubungi Kami
          </h1>
          
          <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Sampaikan kebutuhan website pemerintah Anda. Tim kami akan merespons dalam 1x24 jam.
          </p>
        </div>
        
        {/* Contact Form */}
        <div className="rounded-3xl p-[3px] bg-gradient-to-br from-sky-600/60 to-cyan-400/40 shadow-2xl mb-12 animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <div className="rounded-3xl glass-card dark:glass-card-dark p-8 md:p-10 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-sky-400/20 to-cyan-300/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 h-32 w-32 bg-gradient-to-tr from-cyan-400/20 to-sky-300/20 blur-3xl rounded-full" />
            
            <div className="relative">
              <LeadForm />
            </div>
          </div>
        </div>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 gap-6 stagger-children">
          <div className="group relative rounded-3xl glass-card dark:glass-card-dark p-8 hover:scale-105 hover:shadow-xl transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center mb-4 shadow-xl shadow-sky-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              
              <h3 className="font-bold text-xl mb-2 text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                Email
              </h3>
              
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                Kirim email langsung ke tim kami
              </p>
              
              <a href="mailto:info@egovpapua.id" className="text-sky-600 dark:text-sky-400 font-medium hover:underline">
                info@egovpapua.id
              </a>
            </div>
          </div>
          
          <div className="group relative rounded-3xl glass-card dark:glass-card-dark p-8 hover:scale-105 hover:shadow-xl transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-sky-400 flex items-center justify-center mb-4 shadow-xl shadow-cyan-500/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              
              <h3 className="font-bold text-xl mb-2 text-zinc-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                Lokasi
              </h3>
              
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                Melayani seluruh Papua dan Indonesia
              </p>
              
              <p className="text-sky-600 dark:text-sky-400 font-medium">
                Papua, Indonesia
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center glass dark:glass-dark rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">Jam Operasional:</span> Senin - Jumat, 09:00 - 17:00 WITA
          </p>
        </div>
      </div>
    </div>
  );
}
