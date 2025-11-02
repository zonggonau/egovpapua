# 🔐 Setup Authentication & Admin Dashboard

## 📋 Prerequisites

1. PostgreSQL database sudah running
2. `.env.local` sudah dikonfigurasi

## 🚀 Installation Steps

### 1. Install Dependencies

```bash
# Stop dev server dulu (Ctrl+C)
npm install
```

### 2. Setup Environment Variables

Tambahkan ke `.env.local`:

```bash
# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
```

Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### 3. Run Database Migration

```bash
npm run prisma:migrate -- --name add_auth_portfolio
```

### 4. Create First Admin User

**Option A: Via API (Recommended)**

```bash
curl -X POST http://localhost:3000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@egovpapua.id",
    "password": "admin123"
  }'
```

**Option B: Via Prisma Studio**

```bash
npx prisma studio
```

Buka User table, create new user dengan password hash:
```javascript
// Hash password dengan bcrypt
const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('your-password', 10);
console.log(hash);
```

### 5. Start Dev Server

```bash
npm run dev
```

## 🎯 Access Admin Dashboard

1. **Login**: http://localhost:3000/admin/login
2. **Dashboard**: http://localhost:3000/admin/dashboard
3. **Leads**: http://localhost:3000/admin/leads
4. **Portfolio**: http://localhost:3000/admin/portfolio

## 📝 Default Credentials (if using curl above)

```
Email: admin@egovpapua.id
Password: admin123
```

**⚠️ IMPORTANT: Ganti password setelah login pertama!**

## ✅ Features Implemented

### Authentication
- ✅ NextAuth.js with Credentials Provider
- ✅ Bcrypt password hashing
- ✅ JWT session strategy
- ✅ Protected routes with middleware
- ✅ Login/Logout functionality

### Admin Dashboard
- ✅ Overview stats (Total Leads, New Leads, Portfolio, Conversion Rate)
- ✅ Quick actions menu
- ✅ Responsive design
- ✅ Role-based access (ADMIN, SUPER_ADMIN)

### Database Models
- ✅ User (id, name, email, password, role)
- ✅ Lead (with status tracking: NEW, CONTACTED, QUALIFIED, PROPOSAL_SENT, WON, LOST)
- ✅ Portfolio (title, client, category, description, tags, stats, featured)

## 🔧 Troubleshooting

### Error: EPERM operation not permitted

**Solution**: Stop dev server, then run:
```bash
npm install
```

### Error: Cannot find module 'next-auth'

**Solution**:
```bash
npm install next-auth bcryptjs @types/bcryptjs
```

### Error: Invalid `prisma.user.findUnique()` invocation

**Solution**: Run migration:
```bash
npm run prisma:migrate -- --name add_auth_portfolio
npx prisma generate
```

### Cannot login

**Solution**: Check if user exists in database:
```bash
npx prisma studio
```

## 📚 Next Steps

Setelah authentication berfungsi, kita akan implement:

1. ✅ Leads Management (View, Update Status, Delete)
2. ✅ Portfolio CRUD (Create, Read, Update, Delete)
3. ✅ User Management (untuk SUPER_ADMIN)
4. ✅ Email Notifications
5. ✅ Analytics & Reports

## 🎨 Tech Stack

- **Authentication**: NextAuth.js v4
- **Password**: bcryptjs
- **Database**: Prisma + PostgreSQL
- **Session**: JWT
- **Protection**: Next.js Middleware

---

**Need help?** Check the main README.md or contact the development team.
