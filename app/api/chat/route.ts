import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json();

    // Coba gunakan AI API jika tersedia
    let reply: string;
    
    // Jika ada GEMINI_API_KEY, gunakan Gemini AI
    if (process.env.GEMINI_API_KEY) {
      try {
        reply = await getGeminiResponse(message, context);
      } catch (aiError) {
        console.error('Gemini AI Error, using fallback:', aiError);
        reply = getSmartResponse(message);
      }
    } 
    // Jika ada OPENAI_API_KEY, gunakan OpenAI
    else if (process.env.OPENAI_API_KEY) {
      try {
        reply = await getOpenAIResponse(message, context);
      } catch (aiError) {
        console.error('OpenAI Error, using fallback:', aiError);
        reply = getSmartResponse(message);
      }
    }
    // Fallback ke smart response
    else {
      reply = getSmartResponse(message);
    }

    return NextResponse.json({ 
      reply,
      success: true 
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process message',
        reply: 'Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi kami di info@egovpapua.id'
      },
      { status: 500 }
    );
  }
}

// Google Gemini AI Integration (GRATIS!)
async function getGeminiResponse(message: string, context: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

  const prompt = `${context}

User bertanya: ${message}

Jawab dengan ramah, informatif, dan profesional dalam Bahasa Indonesia. Gunakan emoji yang relevan dan format yang rapi dengan line breaks (\n) untuk readability.`;

  const response = await fetch(`${apiUrl}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
      safetySettings: [
        {
          category: 'HARM_CATEGORY_HARASSMENT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE'
        },
        {
          category: 'HARM_CATEGORY_HATE_SPEECH',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE'
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  const aiReply = data.candidates[0]?.content?.parts[0]?.text || 'Maaf, saya tidak bisa memproses pertanyaan Anda saat ini.';
  
  return aiReply;
}

// OpenAI GPT Integration
async function getOpenAIResponse(message: string, context: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  const apiUrl = 'https://api.openai.com/v1/chat/completions';

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: context
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  const aiReply = data.choices[0]?.message?.content || 'Maaf, saya tidak bisa memproses pertanyaan Anda saat ini.';
  
  return aiReply;
}

function getSmartResponse(userMessage: string): string {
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
  
  // Salam
  if (msg.includes('halo') || msg.includes('hai') || msg.includes('hello') || msg.includes('hi')) {
    return `Halo! Selamat datang di eGov Papua! 👋\n\nSaya AI Assistant yang siap membantu Anda. Saya bisa memberikan informasi tentang:\n\n📦 Paket & Harga\n💼 Portfolio Proyek\n📞 Kontak & Konsultasi\n⚡ Teknologi\n⏱️ Waktu Pengerjaan\n\nAda yang ingin Anda tanyakan?`;
  }
  
  // Default
  return `Terima kasih atas pertanyaan Anda! 😊\n\nSaya bisa bantu informasi tentang:\n📦 Paket & Harga\n💼 Portfolio Proyek\n📞 Kontak & Konsultasi\n⚡ Teknologi yang Digunakan\n⏱️ Waktu Pengerjaan\n\nAtau langsung hubungi kami di info@egovpapua.id untuk konsultasi detail!`;
}
