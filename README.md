# eGov Papua

Website marketplace modern untuk jasa pembuatan website pemerintah di Papua. Dibangun dengan Next.js 16, PostgreSQL, dan Tailwind CSS, siap deploy ke Vercel.

## ✨ Fitur

- 🎨 **Modern UI/UX** - Desain modern dengan glassmorphism dan gradient
- 🌓 **Light/Dark Mode** - Toggle tema dengan penyimpanan preferensi
- 📱 **Fully Responsive** - Optimal di semua ukuran layar
- ⚡ **Performance** - Optimasi Next.js 16 & Tailwind CSS v4
- 🗄️ **Database Ready** - Integrasi Prisma ORM dengan PostgreSQL
- 📊 **Lead Management** - Form kontak dengan penyimpanan database
- 🚀 **Vercel Ready** - Konfigurasi siap deploy

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL (via Prisma)
- **TypeScript**: Full type safety
- **Hosting**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm/yarn/pnpm
- PostgreSQL database (lokal atau cloud seperti Vercel Postgres)

### Installation

1. **Clone & Install**
```bash
git clone <repository-url>
cd egovpapua
npm install
```

2. **Setup Database**

Buat file `.env.local` di root project:
```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
```

3. **Generate Prisma Client & Run Migration**
```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

4. **Run Development Server**
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 📁 Project Structure

```
├── app/
│   ├── api/lead/          # API endpoint untuk lead
│   ├── contact/           # Halaman kontak
│   ├── pricing/           # Halaman paket harga
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles & theme
├── components/
│   ├── Navbar.tsx         # Navigation dengan theme toggle
│   ├── Footer.tsx         # Footer
│   ├── ThemeToggle.tsx    # Light/dark mode toggle
│   ├── PricingCard.tsx    # Kartu paket harga
│   └── LeadForm.tsx       # Form kontak
├── lib/
│   └── prisma.ts          # Prisma client singleton
├── prisma/
│   └── schema.prisma      # Database schema
└── public/                # Static assets
```

## 🎨 Customization

### Warna & Branding

Edit `app/globals.css` untuk mengubah color scheme:
```css
:root {
  --primary: #0ea5e9;    /* Sky blue */
  --accent: #06b6d4;     /* Cyan */
  /* ... */
}
```

### Paket Harga

Edit `app/pricing/page.tsx` untuk mengubah paket dan harga.

### Konten

- Landing: `app/page.tsx`
- Metadata: `app/layout.tsx`

## 🗄️ Database Schema

Model `Lead` untuk menyimpan inquiry:
- `name`, `email`, `phone`, `organization`
- `pkg` (STANDARD | PROFESSIONAL | CUSTOM)
- `message`, `source`, `createdAt`

## 📦 Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run database migrations
```

## 🚀 Deploy ke Vercel

1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Tambahkan environment variable `DATABASE_URL`
4. Deploy otomatis!

Vercel akan otomatis run `postinstall` script untuk generate Prisma client.

## 📝 Environment Variables

Buat `.env.local` untuk development:

```bash
DATABASE_URL="postgresql://..."
```

Untuk production, set di Vercel dashboard.

## 🤝 Contributing

Contributions are welcome! Please open an issue atau pull request.

## 📄 License

MIT License - feel free to use untuk project komersial atau personal.

---

**eGov Papua** - Digitalisasi Pemerintahan Papua 🌏
