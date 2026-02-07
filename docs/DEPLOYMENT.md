# Panduan Deployment ke Vercel

Panduan lengkap untuk deploy aplikasi Task Manager ke Vercel.

---

## 📋 Prerequisites

Sebelum deploy, pastikan:
- ✅ Aplikasi sudah berjalan di localhost
- ✅ Neon Database sudah dikonfigurasi
- ✅ Code sudah di-push ke GitHub
- ✅ Punya akun Vercel (gratis)

---

## 🚀 Step 1: Persiapan GitHub

### 1.1 Initialize Git (Jika Belum)

```bash
git init
git add .
git commit -m "Initial commit: Task Manager with Neon Database"
```

### 1.2 Create GitHub Repository

1. Buka **https://github.com/new**
2. Isi nama repository: `task-manager-neon`
3. Pilih **Public** atau **Private**
4. **JANGAN** centang "Initialize with README" (sudah ada)
5. Klik **"Create repository"**

### 1.3 Push ke GitHub

```bash
git branch -M main
git remote add origin https://github.com/username/task-manager-neon.git
git push -u origin main
```

> [!NOTE]
> Ganti `username` dengan username GitHub Anda.

---

## ☁️ Step 2: Deploy ke Vercel

### 2.1 Login ke Vercel

1. Buka **https://vercel.com**
2. Klik **"Sign Up"** atau **"Login"**
3. Login dengan **GitHub** (recommended)

### 2.2 Import Project

1. Di Vercel Dashboard, klik **"Add New..."** → **"Project"**
2. Pilih repository `task-manager-neon` dari list
3. Klik **"Import"**

### 2.3 Configure Project

Vercel akan auto-detect Next.js. Anda akan melihat:

- **Framework Preset**: Next.js ✅ (auto-detected)
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅

**Jangan ubah apapun**, biarkan default.

### 2.4 Tambahkan Environment Variables

> [!IMPORTANT]
> **WAJIB!** Tanpa environment variables, aplikasi tidak bisa connect ke database.

1. Scroll ke bagian **"Environment Variables"**
2. Klik **"Add"** atau expand section
3. Tambahkan variable:

| Key | Value | Environments |
|-----|-------|--------------|
| `DATABASE_URL` | `postgresql://user:pass@...` | Production, Preview, Development |

**Value**: Copy connection string dari Neon Console (Pooled connection)

4. Centang **semua environments** (Production, Preview, Development)

### 2.5 Deploy!

1. Klik tombol **"Deploy"**
2. Tunggu 2-3 menit
3. Vercel akan:
   - Install dependencies
   - Build aplikasi
   - Deploy ke production

### 2.6 Selesai!

Setelah deploy selesai:
- Klik **"Visit"** untuk buka aplikasi
- URL akan seperti: `https://task-manager-neon.vercel.app`

---

## 🔄 Update Aplikasi

Setiap kali Anda push ke GitHub, Vercel akan otomatis deploy ulang.

### Update Code

```bash
# Edit code Anda
git add .
git commit -m "Update: fitur baru"
git push
```

Vercel akan otomatis detect dan deploy! 🚀

---

## 🎯 Custom Domain (Opsional)

### Tambah Custom Domain

1. Di Vercel Dashboard, pilih project Anda
2. Klik tab **"Settings"** → **"Domains"**
3. Klik **"Add"**
4. Masukkan domain Anda (misalnya: `taskmanager.com`)
5. Follow instruksi untuk setup DNS

---

## 🔍 Monitoring & Logs

### Melihat Logs

1. Di Vercel Dashboard, pilih project
2. Klik tab **"Deployments"**
3. Klik deployment yang ingin dilihat
4. Klik **"View Function Logs"**

### Analytics

1. Klik tab **"Analytics"**
2. Lihat:
   - Page views
   - Unique visitors
   - Top pages
   - Performance metrics

---

## 🆘 Troubleshooting

### Error: "DATABASE_URL is not defined"

**Penyebab**: Environment variables belum ditambahkan

**Solusi**:
1. Buka **Project Settings** → **Environment Variables**
2. Tambahkan `DATABASE_URL`
3. Redeploy: **Deployments** → **...** → **Redeploy**

### Error: "Build failed"

**Penyebab**: Error di code atau dependencies

**Solusi**:
1. Cek **Build Logs** untuk detail error
2. Test build di local: `npm run build`
3. Fix error, commit, push

### Error: "Connection timeout" di Production

**Penyebab**: Neon region terlalu jauh dari Vercel region

**Solusi**:
1. Cek Vercel region: **Project Settings** → **General**
2. Cek Neon region di Neon Console
3. Pastikan keduanya di region yang sama atau dekat

---

## 📚 Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Neon + Vercel**: https://neon.tech/docs/guides/vercel

---

## ✅ Deployment Checklist

- [ ] Code di-push ke GitHub
- [ ] Login ke Vercel
- [ ] Import project dari GitHub
- [ ] Tambahkan `DATABASE_URL` environment variable
- [ ] Deploy
- [ ] Test aplikasi di production URL
- [ ] Verify CRUD operations berfungsi
- [ ] (Opsional) Setup custom domain

---

**Selamat! Aplikasi Anda sudah live! 🎉**
