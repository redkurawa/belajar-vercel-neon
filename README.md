# Task Manager App dengan Neon Database

Aplikasi Task Manager sederhana menggunakan Next.js dan Neon Database (PostgreSQL serverless).

## 🚀 Fitur

- ✅ Create, Read, Update, Delete (CRUD) tasks
- ✅ Toggle status task (pending ↔ completed)
- ✅ Real-time database dengan Neon PostgreSQL
- ✅ Design modern dengan animasi
- ✅ Responsive untuk mobile dan desktop
- ✅ Deploy-ready untuk Vercel

## 📋 Prerequisites

- Node.js 18+ 
- npm atau yarn
- Akun Neon Database (gratis)

## 🛠️ Setup Lokal

### 1. Clone atau Download Project

```bash
cd c:\Users\cube\Desktop\anti02
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Neon Database

**Ikuti panduan lengkap di:** [docs/NEON_SETUP.md](docs/NEON_SETUP.md)

Ringkasan singkat:
1. Buat akun di https://neon.tech
2. Buat project baru
3. Copy connection string (pilih "Pooled connection")
4. Jalankan SQL schema (lihat `lib/init-db.sql`)

### 4. Buat File `.env.local`

Buat file `.env.local` di root folder dan tambahkan:

```env
DATABASE_URL=postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
```

**Ganti dengan connection string Anda dari Neon Console!**

### 5. Jalankan Development Server

```bash
npm run dev
```

Buka browser: **http://localhost:3000**

## ☁️ Deploy ke Vercel

**Panduan lengkap:** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

### Ringkasan Singkat

#### 1. Push ke GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

#### 2. Deploy di Vercel

1. Login ke https://vercel.com
2. Klik "Add New..." → "Project"
3. Import repository GitHub Anda
4. Tambahkan Environment Variable:
   - **Key**: `DATABASE_URL`
   - **Value**: Connection string dari Neon
5. Klik "Deploy"

#### 3. Selesai!

Aplikasi Anda sudah live di `https://your-app.vercel.app`

## 📁 Struktur Project

```
anti02/
├── app/
│   ├── api/
│   │   └── tasks/
│   │       ├── route.js          # GET & POST tasks
│   │       └── [id]/route.js     # PUT & DELETE task
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Main page
│   └── globals.css               # Global styles
├── lib/
│   ├── db.js                     # Database connection
│   └── init-db.sql               # Database schema
├── .env.local                    # Environment variables (local)
├── .env.local.example            # Template untuk .env.local
├── package.json
└── README.md
```

## 🗄️ Database Schema

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19
- **Database**: Neon PostgreSQL (Serverless)
- **Styling**: Vanilla CSS dengan modern design
- **Deployment**: Vercel

## 📖 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/tasks` | Get semua tasks |
| POST | `/api/tasks` | Create task baru |
| PUT | `/api/tasks/[id]` | Update task |
| DELETE | `/api/tasks/[id]` | Delete task |

## 🆘 Troubleshooting

### Error: "Connection timeout"
- Cek internet connection
- Pastikan connection string benar
- Cek region Neon (pilih yang terdekat)

### Error: "Password authentication failed"
- Copy ulang connection string dari Neon Console
- Pastikan tidak ada spasi atau karakter tambahan

### Data tidak muncul
- Restart dev server (`Ctrl+C` lalu `npm run dev`)
- Cek `.env.local` sudah benar
- Cek browser console untuk error

## 📚 Resources

- [Neon Setup Guide](docs/NEON_SETUP.md) - Panduan lengkap setup Neon Database
- [Deployment Guide](docs/DEPLOYMENT.md) - Panduan deploy ke Vercel
- [Neon Documentation](https://neon.tech/docs)
- [Next.js Documentation](https://nextjs.org/docs)

## 📝 License

MIT

---

**Dibuat dengan ❤️ menggunakan Next.js dan Neon Database**
