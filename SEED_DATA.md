# 🌱 Seed Data Guide

## 📋 Apa yang Akan Di-seed?

### 1. **Admin User** 👤
```
Name: Admin eGov Papua
Email: admin@egovpapua.id
Password: admin123
Role: ADMIN
```

### 2. **Sample Leads** (5 leads) 📧
- **Budi Santoso** - PROFESSIONAL package (NEW)
- **Siti Rahmawati** - STANDARD package (CONTACTED)
- **Ahmad Wijaya** - CUSTOM package (QUALIFIED)
- **Dewi Lestari** - PROFESSIONAL package (PROPOSAL_SENT)
- **Eko Prasetyo** - STANDARD package (WON)

### 3. **Sample Portfolio** (6 projects) 📁
- Website Pemerintah Kota Jayapura (Featured)
- Portal Dinas Kesehatan Papua (Featured)
- Website Kecamatan Abepura
- E-PPID Kabupaten Jayapura (Featured)
- Portal Layanan Perizinan Online
- Website Dinas Pendidikan Papua

---

## 🚀 Cara Menjalankan Seed

### Option 1: Otomatis dengan Migration

```bash
# Reset database dan seed
npx prisma migrate reset
```

Ini akan:
1. Drop database
2. Recreate database
3. Run migrations
4. Run seed automatically

### Option 2: Manual Seed

```bash
# Install tsx jika belum
npm install

# Run seed
npm run prisma:seed
```

### Option 3: Prisma Studio

```bash
# Buka Prisma Studio
npx prisma studio
```

Kemudian tambahkan data manual di browser.

---

## 🔧 Setup Step-by-Step

### 1. Install Dependencies

```bash
npm install
```

### 2. Reset Database (Recommended)

```bash
# Ini akan drop, recreate, migrate, dan seed
npx prisma migrate reset
```

**⚠️ WARNING:** Ini akan menghapus semua data yang ada!

### 3. Verify Data

```bash
# Buka Prisma Studio
npx prisma studio
```

Atau login ke admin panel:
```
URL: http://localhost:3000/admin/login
Email: admin@egovpapua.id
Password: admin123
```

---

## 📊 Data yang Di-seed

### Admin User
- ✅ 1 admin user dengan password ter-hash
- ✅ Role: ADMIN
- ✅ Siap untuk login

### Leads
- ✅ 5 sample leads dengan berbagai status
- ✅ Mix package types (STANDARD, PROFESSIONAL, CUSTOM)
- ✅ Realistic data (nama, email, phone, message)

### Portfolio
- ✅ 6 sample projects
- ✅ 3 featured projects
- ✅ Dengan images (Unsplash)
- ✅ Tags dan categories
- ✅ Realistic descriptions

---

## 🎯 Testing Scenarios

### Test Login
```
Email: admin@egovpapua.id
Password: admin123
```

### Test Dashboard
- Check stats: 5 leads, 1 new lead, 6 portfolios
- Conversion rate: 20% (1 WON dari 5 total)

### Test Leads Management
- Filter by status
- Update lead status
- Delete lead

### Test Portfolio Management
- View all portfolios
- Edit portfolio
- Delete portfolio
- Create new portfolio

---

## 🔄 Re-seed Database

Jika ingin reset dan seed ulang:

```bash
# Option 1: Full reset
npx prisma migrate reset

# Option 2: Seed only (tanpa drop)
npm run prisma:seed
```

**Note:** Option 2 akan error jika data sudah ada (duplicate email).

---

## 🐛 Troubleshooting

### Error: "Unique constraint failed on the fields: (`email`)"

**Solution:** Admin user sudah ada. Gunakan:
```bash
npx prisma migrate reset
```

### Error: "Cannot find module 'tsx'"

**Solution:**
```bash
npm install tsx --save-dev
```

### Error: "Prisma Client is not generated"

**Solution:**
```bash
npx prisma generate
npm run prisma:seed
```

### Seed tidak jalan otomatis

**Solution:** Pastikan `prisma.seed` ada di package.json:
```json
"prisma": {
  "seed": "tsx prisma/seed.ts"
}
```

---

## 📝 Customize Seed Data

Edit `prisma/seed.ts` untuk mengubah:
- Admin credentials
- Sample leads
- Sample portfolios
- Jumlah data

Contoh menambah admin:
```typescript
const superAdmin = await prisma.user.create({
  data: {
    name: 'Super Admin',
    email: 'superadmin@egovpapua.id',
    password: await bcrypt.hash('super123', 10),
    role: 'SUPER_ADMIN',
  },
});
```

---

## ✅ Checklist After Seeding

- [ ] Admin user created
- [ ] Can login to `/admin/login`
- [ ] Dashboard shows correct stats
- [ ] Leads visible in `/admin/leads`
- [ ] Portfolio visible in `/admin/portfolio`
- [ ] Can update lead status
- [ ] Can create/edit/delete portfolio

---

## 🎉 Ready to Go!

Setelah seed berhasil, Anda bisa:
1. Login ke admin panel
2. Explore dashboard
3. Manage leads
4. Manage portfolio
5. Test semua fitur

**Default Login:**
```
URL: http://localhost:3000/admin/login
Email: admin@egovpapua.id
Password: admin123
```

**⚠️ IMPORTANT:** Ganti password setelah login pertama!
