"use client";
import { useState } from "react";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Halo! Saya AI Assistant eGov Papua. Ada yang bisa saya bantu? 🤖",
      sender: "admin",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const getAIResponse = async (userMessage: string) => {
    // Context untuk AI tentang eGov Papua
    const context = `Kamu adalah AI Assistant untuk eGov Papua, sebuah perusahaan jasa pembuatan website pemerintah di Papua, Indonesia.

Informasi Perusahaan:
- Nama: eGov Papua
- Layanan: Jasa pembuatan website pemerintah modern
- Teknologi: Next.js, PostgreSQL, Vercel hosting
- Lokasi: Papua, Indonesia
- Email: info@egovpapua.id
- Pengalaman: 5+ tahun, 25+ proyek, 15+ instansi

Paket Layanan:
1. STANDAR (Rp 7.500.000):
   - Landing page modern & responsif
   - 10 halaman konten
   - Form kontak & email
   - Hosting Vercel 1 tahun gratis
   - SSL & Security
   - Google Analytics
   - Training admin panel
   - 1 bulan maintenance gratis

2. PROFESIONAL (Rp 17.500.000) - POPULER:
   - Desain kustom premium
   - Unlimited halaman
   - Sistem berita & artikel
   - PPID (dokumen publik)
   - SEO optimization advanced
   - Social media integration
   - Live chat widget
   - Newsletter system
   - Training lengkap
   - 3 bulan maintenance gratis

3. CUSTOM (Mulai Rp 35jt):
   - Fully customizable
   - Dashboard analytics
   - Integrasi SSO/LDAP
   - API integration
   - Multi-user role management
   - E-signature ready
   - Payment gateway
   - Mobile apps ready
   - 24/7 priority support
   - 6 bulan maintenance gratis

Jawab pertanyaan user dengan ramah, informatif, dan profesional dalam Bahasa Indonesia. Jika ditanya tentang hal di luar konteks eGov Papua, arahkan kembali ke layanan kami.`;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, context }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      return data.reply;
    } catch (error) {
      console.error('AI Error:', error);
      // Fallback response jika API gagal
      return getSmartFallbackResponse(userMessage);
    }
  };

  const getSmartFallbackResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    // Paket & Harga
    if (msg.includes('paket') || msg.includes('harga') || msg.includes('biaya') || msg.includes('price')) {
      return `Kami menyediakan 3 paket layanan:\n\n📦 STANDAR - Rp 7.500.000\nCocok untuk website informasi dasar (kecamatan, kelurahan)\n\n⭐ PROFESIONAL - Rp 17.500.000 (Populer!)\nPortal lengkap dengan PPID, berita, SEO advanced\n\n🚀 CUSTOM - Mulai Rp 35jt\nSolusi enterprise dengan SSO, dashboard, API integration\n\nSemua paket termasuk hosting Vercel & SSL. Mau info detail paket mana?`;
    }
    
    // Standar
    if (msg.includes('standar') || msg.includes('standard')) {
      return `Paket STANDAR (Rp 7.500.000):\n✅ Landing page modern & responsif\n✅ 10 halaman konten\n✅ Form kontak & email\n✅ Hosting Vercel 1 tahun gratis\n✅ SSL & Security\n✅ Google Analytics\n✅ Training admin panel\n✅ 1 bulan maintenance gratis\n\nCocok untuk kecamatan, kelurahan, atau dinas dengan kebutuhan website informasi sederhana. Mau konsultasi lebih lanjut?`;
    }
    
    // Profesional
    if (msg.includes('profesional') || msg.includes('professional')) {
      return `Paket PROFESIONAL (Rp 17.500.000) - PALING POPULER! ⭐\n✅ Desain kustom premium\n✅ Unlimited halaman\n✅ Sistem berita & artikel\n✅ PPID (dokumen publik)\n✅ SEO optimization advanced\n✅ Social media integration\n✅ Live chat widget\n✅ Newsletter system\n✅ Training lengkap\n✅ 3 bulan maintenance gratis\n\nIdeal untuk dinas, badan, atau instansi dengan kebutuhan e-government kompleks. Tertarik?`;
    }
    
    // Custom
    if (msg.includes('custom') || msg.includes('enterprise')) {
      return `Paket CUSTOM (Mulai Rp 35jt) 🚀\n✅ Fully customizable\n✅ Dashboard analytics & reporting\n✅ Integrasi SSO/LDAP\n✅ API integration\n✅ Multi-user role management\n✅ E-signature ready\n✅ Payment gateway\n✅ Mobile apps ready\n✅ 24/7 priority support\n✅ 6 bulan maintenance gratis\n\nUntuk pemda, kementerian, atau instansi besar. Harga disesuaikan kompleksitas. Mau diskusi kebutuhan Anda?`;
    }
    
    // Kontak
    if (msg.includes('kontak') || msg.includes('hubungi') || msg.includes('contact') || msg.includes('email') || msg.includes('whatsapp')) {
      return `Hubungi kami:\n\n📧 Email: info@egovpapua.id\n📍 Lokasi: Papua, Indonesia\n⏰ Jam Operasional: Senin-Jumat, 09:00-17:00 WITA\n\nSilakan kirim email atau klik tombol "Konsultasi" di website untuk form lengkap. Tim kami akan merespons dalam 1x24 jam!`;
    }
    
    // Portfolio
    if (msg.includes('portfolio') || msg.includes('proyek') || msg.includes('project') || msg.includes('contoh')) {
      return `Kami telah menangani 25+ proyek untuk 15+ instansi pemerintah di Papua! 🎯\n\nBeberapa proyek:\n✅ Website Pemerintah Kota\n✅ Portal Layanan Dinas Kesehatan\n✅ E-Government Dashboard\n✅ Sistem Informasi Publik (PPID)\n✅ Website Kecamatan\n✅ Sistem Perizinan Online\n\nLihat portfolio lengkap di halaman Portfolio kami. Mau info lebih detail?`;
    }
    
    // Teknologi
    if (msg.includes('teknologi') || msg.includes('tech') || msg.includes('stack') || msg.includes('nextjs') || msg.includes('vercel')) {
      return `Teknologi yang kami gunakan:\n\n⚡ Next.js 16 - Framework React modern\n🗄️ PostgreSQL - Database reliable\n☁️ Vercel - Hosting cepat & aman\n🎨 Tailwind CSS v4 - Styling modern\n🔒 SSL Certificate - Keamanan terjamin\n📊 Google Analytics - Tracking visitor\n\nSemua teknologi terkini untuk performa maksimal & skalabilitas tinggi!`;
    }
    
    // Waktu pengerjaan
    if (msg.includes('lama') || msg.includes('waktu') || msg.includes('durasi') || msg.includes('berapa lama')) {
      return `Estimasi waktu pengerjaan:\n\n⏱️ Paket Standar: 2-3 minggu\n⏱️ Paket Profesional: 4-6 minggu\n⏱️ Paket Custom: 6-12 minggu\n\nWaktu disesuaikan dengan kompleksitas dan kebutuhan. Kami pastikan kualitas terbaik!`;
    }
    
    // Maintenance
    if (msg.includes('maintenance') || msg.includes('support') || msg.includes('dukungan')) {
      return `Maintenance & Support:\n\n✅ Standar: 1 bulan gratis, lalu Rp 500K-1jt/tahun\n✅ Profesional: 3 bulan gratis, lalu Rp 1-2jt/tahun\n✅ Custom: 6 bulan gratis, 24/7 priority support\n\nSudah termasuk update, backup, dan technical support!`;
    }
    
    // Default
    return `Terima kasih atas pertanyaan Anda! 😊\n\nSaya bisa bantu informasi tentang:\n📦 Paket & Harga\n💼 Portfolio Proyek\n📞 Kontak & Konsultasi\n⚡ Teknologi yang Digunakan\n⏱️ Waktu Pengerjaan\n\nAtau langsung hubungi kami di info@egovpapua.id untuk konsultasi detail!`;
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage;
    const newMessage = {
      id: messages.length + 1,
      text: userMsg,
      sender: "user",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Get AI response
    const aiReply = await getAIResponse(userMsg);
    
    setIsTyping(false);
    const aiMessage = {
      id: messages.length + 2,
      text: aiReply,
      sender: "admin",
      time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, aiMessage]);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[9998] h-14 w-14 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-2xl shadow-sky-500/50 hover:shadow-3xl hover:shadow-sky-500/60 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Live Chat"
      >
        {isOpen ? (
          <svg className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
        
        {/* Notification Badge */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center animate-pulse">
            1
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-[9998] w-full max-w-sm animate-scale-in">
          <div className="rounded-3xl p-[2px] bg-gradient-to-br from-sky-600/70 to-cyan-400/50 shadow-2xl">
            <div className="rounded-3xl bg-white overflow-hidden flex flex-col h-[500px]">
              {/* Header */}
              <div className="bg-gradient-to-r from-sky-600 to-cyan-500 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                      <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-400 border-2 border-white"></span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">eGov Papua</h3>
                    <p className="text-xs text-white/80">Online</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Close chat"
                >
                  <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        message.sender === "user"
                          ? "bg-gradient-to-r from-sky-600 to-cyan-500 text-white rounded-br-none"
                          : "bg-white border border-zinc-200 text-zinc-800 rounded-bl-none"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === "user" ? "text-white/70" : "text-zinc-500"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
                
                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-zinc-200 rounded-2xl rounded-bl-none px-4 py-3">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                        <span className="h-2 w-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                        <span className="h-2 w-2 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <div className="px-4 py-2 bg-white border-t border-zinc-200">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  <button
                    onClick={() => setInputMessage("Saya ingin informasi paket pricing")}
                    className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-xs font-medium whitespace-nowrap transition-colors"
                  >
                    💰 Paket Harga
                  </button>
                  <button
                    onClick={() => setInputMessage("Saya ingin konsultasi")}
                    className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-xs font-medium whitespace-nowrap transition-colors"
                  >
                    💬 Konsultasi
                  </button>
                  <button
                    onClick={() => setInputMessage("Lihat portfolio")}
                    className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-xs font-medium whitespace-nowrap transition-colors"
                  >
                    📁 Portfolio
                  </button>
                </div>
              </div>

              {/* Input */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-zinc-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ketik pesan..."
                    className="flex-1 px-4 py-2 rounded-full border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim()}
                    className="h-10 w-10 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white flex items-center justify-center hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
