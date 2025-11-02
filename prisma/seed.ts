import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@egovpapua.id' },
    update: {},
    create: {
      name: 'Admin eGov Papua',
      email: 'admin@egovpapua.id',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create Sample Leads
  const leads = [
    {
      name: 'Budi Santoso',
      email: 'budi@pemkot.go.id',
      phone: '081234567890',
      message: 'Saya tertarik dengan paket profesional untuk website dinas kami',
      pkg: 'PROFESSIONAL' as const,
      status: 'NEW' as const,
    },
    {
      name: 'Siti Rahmawati',
      email: 'siti@kecamatan.go.id',
      phone: '081234567891',
      message: 'Butuh website untuk kecamatan, budget terbatas',
      pkg: 'STANDARD' as const,
      status: 'CONTACTED' as const,
    },
    {
      name: 'Ahmad Wijaya',
      email: 'ahmad@pemda.go.id',
      phone: '081234567892',
      message: 'Perlu sistem e-government lengkap dengan integrasi SSO',
      pkg: 'CUSTOM' as const,
      status: 'QUALIFIED' as const,
    },
    {
      name: 'Dewi Lestari',
      email: 'dewi@dinkes.go.id',
      phone: '081234567893',
      message: 'Website untuk dinas kesehatan dengan sistem informasi',
      pkg: 'PROFESSIONAL' as const,
      status: 'PROPOSAL_SENT' as const,
    },
    {
      name: 'Eko Prasetyo',
      email: 'eko@kelurahan.go.id',
      phone: '081234567894',
      message: 'Website kelurahan sederhana',
      pkg: 'STANDARD' as const,
      status: 'WON' as const,
    },
  ];

  for (const lead of leads) {
    await prisma.lead.create({ data: lead });
  }
  console.log(`✅ Created ${leads.length} sample leads`);

  // Create Sample Portfolio
  const portfolios = [
    {
      title: 'Website Pemerintah Kota Jayapura',
      client: 'Pemerintah Kota Jayapura',
      category: 'E-Government',
      description: 'Portal informasi dan layanan publik untuk masyarakat Kota Jayapura. Dilengkapi dengan sistem PPID, berita, dan layanan pengaduan online.',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800',
      tags: ['Next.js', 'PostgreSQL', 'PPID', 'E-Government'],
      featured: true,
    },
    {
      title: 'Portal Dinas Kesehatan Papua',
      client: 'Dinas Kesehatan Provinsi Papua',
      category: 'Health Information System',
      description: 'Sistem informasi kesehatan terintegrasi dengan data rumah sakit, puskesmas, dan program kesehatan masyarakat.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      tags: ['React', 'Dashboard', 'Analytics', 'Healthcare'],
      featured: true,
    },
    {
      title: 'Website Kecamatan Abepura',
      client: 'Kecamatan Abepura',
      category: 'Government Portal',
      description: 'Website informasi kecamatan dengan layanan administrasi online, pengumuman, dan galeri kegiatan.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
      tags: ['Next.js', 'Responsive', 'Admin Panel'],
      featured: false,
    },
    {
      title: 'E-PPID Kabupaten Jayapura',
      client: 'Pemerintah Kabupaten Jayapura',
      category: 'PPID System',
      description: 'Sistem Pejabat Pengelola Informasi dan Dokumentasi (PPID) elektronik untuk transparansi informasi publik.',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800',
      tags: ['Document Management', 'PPID', 'Transparency'],
      featured: true,
    },
    {
      title: 'Portal Layanan Perizinan Online',
      client: 'DPMPTSP Kota Jayapura',
      category: 'Licensing System',
      description: 'Sistem perizinan online untuk mempermudah masyarakat mengurus izin usaha dan dokumen perizinan lainnya.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
      tags: ['OSS', 'Licensing', 'E-Service', 'Integration'],
      featured: false,
    },
    {
      title: 'Website Dinas Pendidikan Papua',
      client: 'Dinas Pendidikan Provinsi Papua',
      category: 'Education Portal',
      description: 'Portal pendidikan dengan sistem informasi sekolah, data siswa, guru, dan program pendidikan.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
      tags: ['Education', 'Data Management', 'Reporting'],
      featured: false,
    },
  ];

  for (const portfolio of portfolios) {
    await prisma.portfolio.create({ data: portfolio });
  }
  console.log(`✅ Created ${portfolios.length} sample portfolios`);

  // Create Sample Blog Posts
  const blogs = [
    {
      title: 'Panduan Lengkap Pembuatan Website Pemerintah',
      slug: 'panduan-lengkap-pembuatan-website-pemerintah',
      excerpt: 'Learn the complete guide to creating government websites that comply with Indonesian regulations and best practices.',
      content: `
        <h2>Why Government Websites Need Special Considerations</h2>
        <p>Government websites serve as the primary digital interface between public institutions and citizens. They must be accessible, secure, and informative while maintaining professional standards that reflect the dignity of public service.</p>
        
        <h2>Key Requirements for Government Websites</h2>
        <ul>
          <li><strong>Accessibility (A11Y):</strong> Must comply with WCAG 2.1 Level AA standards</li>
          <li><strong>Security:</strong> ISO 27001 compliance and regular security audits</li>
          <li><strong>Performance:</strong> Fast loading times even in low-bandwidth areas</li>
          <li><strong>Mobile Responsiveness:</strong> Must work on all device types</li>
          <li><strong>Content Management:</strong> Easy updating for non-technical staff</li>
        </ul>
        
        <h2>Technical Implementation</h2>
        <p>Modern government websites should be built using:</p>
        <ul>
          <li>React or Next.js for dynamic content</li>
          <li>PostgreSQL for secure data management</li>
          <li>Cloud hosting with Indonesian data centers</li>
          <li>SSL certificates and HTTPS enforcement</li>
        </ul>
      `,
      coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      author: 'Admin eGov Papua',
      published: true,
      featured: true,
      tags: ['Government', 'Web Development', 'Accessibility', 'Security'],
      readTime: 5,
    },
    {
      title: 'Mengoptimalkan Website Dinas untuk SEO',
      slug: 'mengoptimalkan-website-dinas-untuk-seo',
      excerpt: 'Strategi SEO khusus untuk website pemerintah daerah agar mudah ditemukan masyarakat.',
      content: `
        <h2>SEO untuk Website Pemerintah</h2>
        <p>Search Engine Optimization (SEO) untuk website pemerintah memiliki tantangan dan karakteristik tersendiri. Tujuannya bukan komersial, namun untuk memastikan informasi publik mudah diakses.</p>
        
        <h2>Strategi Utama</h2>
        <ol>
          <li><strong>Konten Lokal:</strong> Fokus pada informasi relevan untuk wilayah</li>
          <li><strong>Struktur Informasi Jelas:</strong> Menu dan navigasi yang intuitif</li>
          <li><strong>Update Regular:</strong> Konten selalu terbaru dan relevan</li>
          <li><strong>Mobile First:</strong> Optimasi untuk pengguna mobile</li>
        </ol>
        
        <h2>Implementasi Teknis</h2>
        <p>Beberapa implementasi SEO yang efektif:</p>
        <ul>
          <li>Meta tags yang deskriptif</li>
          <li>URL yang readable dan SEO-friendly</li>
          <li>Internal linking yang baik</li>
          <li>Performance optimization</li>
        </ul>
      `,
      coverImage: 'https://images.unsplash.com/photo-1557829029209-4d43339ee12b?w=800',
      author: 'Admin eGov Papua',
      published: true,
      featured: false,
      tags: ['SEO', 'Optimization', 'Government', 'Marketing'],
      readTime: 4,
    },
    {
      title: 'Integrasi SSO untuk Website Pemerintah',
      slug: 'integrasi-sso-untuk-website-pemerintah',
      excerpt: 'Single Sign-On solution implementation for seamless authentication across government platforms.',
      content: `
        <h2>What is SSO?</h2>
        <p>Single Sign-On (SSO) allows users to access multiple applications with one set of credentials. For government websites, this means citizens can access various services using a single account.</p>
        
        <h2>Benefits of SSO Implementation</h2>
        <ul>
          <li>Improved user experience with fewer logins</li>
          <li>Enhanced security through centralized authentication</li>
          <li>Easier account management</li>
          <li>Reduced password fatigue</li>
          <li>Better tracking and analytics</li>
        </ul>
        
        <h2>Technical Implementation</h2>
        <p>SSO implementation typically involves:</p>
        <ul>
          <li>OAuth 2.0 or SAML protocols</li>
          <li>Identity provider setup</li>
          <li>Service provider configuration</li>
          <li>User mapping and synchronization</li>
        </ul>
        
        <h2>Best Practices</h2>
        <p>When implementing SSO for government websites:</p>
        <ul>
          <li>Ensure compliance with data protection regulations</li>
          <li>Implement proper logout mechanisms</li>
          <li>Provide fallback authentication methods</li>
          <li>Regular security audits</li>
        </ul>
      `,
      coverImage: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
      author: 'Admin eGov Papua',
      published: true,
      featured: false,
      tags: ['SSO', 'Authentication', 'Security', 'Integration'],
      readTime: 6,
    },
    {
      title: 'Keamanan Data pada Website Pemerintah',
      slug: 'keamanan-data-pada-website-pemerintah',
      excerpt: 'Pentingnya keamanan data dan cara melindungi informasi sensitif di website institusi pemerintah.',
      content: `
        <h2>Mengapa Keamanan Data Penting?</h2>
        <p>Website pemerintah menangani data sensitif warga, termasuk informasi pribadi dan dokumen resmi. Keamanan data bukan hanya pilihan, melainkan kewajiban.</p>
        
        <h2>Ancaman Utama</h2>
        <ul>
          <li><strong>SQL Injection:</strong> Serangan melalui input form</li>
          <li><strong>XSS Attacks:</strong> Injeksi script berbahaya</li>
          <li><strong>Data Breach:</strong> Kebocoran informasi sensitif</li>
          <li><strong>DDoS:</strong> Serangan yang membuat website tidak dapat diakses</li>
        </ul>
        
        <h2>Langkah Perlindungan</h2>
        <ol>
          <li><strong>Encryption:</strong> Enkripsi data sensitif</li>
          <li><strong>Regular Backups:</strong> Backup data terjadwal</li>
          <li><strong>Access Control:</strong> Batasi akses berdasarkan peran</li>
          <li><strong>Security Audits:</strong> Pemeriksaan keamanan rutin</li>
        </ol>
        
        <h2>Tools dan Teknologi</h2>
        <p>Implementasi keamanan yang direkomendasikan:</p>
        <ul>
          <li>Web Application Firewall (WAF)</li>
          <li>SSL/TLS certificates</li>
          <li>Regular security scanning</li>
          <li>Penetration testing</li>
        </ul>
      `,
      coverImage: 'https://images.unsplash.com/photo-1563013544-657c1a2d2c62?w=800',
      author: 'Admin eGov Papua',
      published: false,
      featured: false,
      tags: ['Security', 'Data Protection', 'Compliance', 'Privacy'],
      readTime: 7,
    },
  ];

  for (const blog of blogs) {
    await prisma.blog.create({ data: blog });
  }
  console.log(`✅ Created ${blogs.length} sample blog posts`);

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
