# Panduan Konfigurasi Neon Database - Step by Step

Panduan lengkap untuk setup Neon Database dari awal sampai siap digunakan di aplikasi Anda.

---

## 📋 Apa itu Neon Database?

**Neon** adalah serverless PostgreSQL database yang:
- ✅ Gratis untuk mulai (Free tier tersedia)
- ✅ Auto-scaling dan auto-suspend (hemat biaya)
- ✅ Cocok untuk deployment di Vercel
- ✅ Setup sangat cepat (< 5 menit)
- ✅ PostgreSQL penuh (bukan subset)

---

## 🚀 Step 1: Membuat Akun Neon

### 1.1 Buka Website Neon

1. Buka browser dan kunjungi: **https://neon.tech**
2. Klik tombol **"Sign Up"** atau **"Get Started"** di pojok kanan atas

### 1.2 Pilih Metode Sign Up

Anda bisa sign up dengan:
- **GitHub** (Recommended - paling cepat)
- **Google**
- **Email**

> [!TIP]
> Gunakan GitHub atau Google untuk sign up lebih cepat tanpa perlu verifikasi email.

### 1.3 Authorize Akun

- Jika pilih GitHub/Google, klik **"Authorize"** atau **"Allow"**
- Jika pilih Email, cek inbox dan klik link verifikasi

### 1.4 Selesai!

Setelah login, Anda akan masuk ke **Neon Console Dashboard**.

---

## 🗄️ Step 2: Membuat Project Baru

> [!NOTE]
> **Update 2026:** Neon sekarang merekomendasikan integrasi dengan Vercel untuk membuat project. Anda bisa pilih salah satu dari 2 cara di bawah:
> - **Cara A** (Recommended): Lewat Vercel Integration - Otomatis setup
> - **Cara B** (Manual): Langsung di Neon Console - Lebih fleksibel

---

### Cara A: Membuat Project via Vercel Integration (Recommended)

Jika Anda melihat pesan **"To create a new project, use the Neon Postgres integration in Vercel"**:

#### A.1 Login ke Vercel

1. Buka **https://vercel.com** dan login
2. Jika belum punya akun, sign up dengan GitHub/Google

#### A.2 Install Neon Integration

1. Di Vercel Dashboard, klik **"Storage"** di sidebar
2. Atau langsung ke: **https://vercel.com/integrations/neon**
3. Klik **"Add Integration"**
4. Pilih scope (Personal atau Team)
5. Klik **"Install"**

#### A.3 Create Database

1. Setelah install, klik **"Create Database"**
2. Pilih project Vercel (atau buat baru)
3. Isi konfigurasi:
   - **Database Name**: `task-manager-db`
   - **Region**: Singapore (atau terdekat)
4. Klik **"Create"**

#### A.4 Get Connection String

1. Setelah database dibuat, Vercel akan otomatis menambahkan environment variables
2. Anda bisa lihat connection string di **Project Settings → Environment Variables**
3. Copy value dari `DATABASE_URL`

> [!TIP]
> Dengan cara ini, environment variables otomatis ter-setup di Vercel! Anda hanya perlu copy ke `.env.local` untuk development lokal.

---

### Cara B: Membuat Project Manual di Neon Console

Jika Anda ingin membuat project langsung di Neon tanpa Vercel:

#### B.1 Akses Direct Project Creation

Ada beberapa cara untuk bypass Vercel integration:

**Opsi 1: Gunakan Link Langsung**
- Buka: **https://console.neon.tech/app/projects/new**
- Atau klik logo Neon di kiri atas → pilih organization → klik "New Project"

**Opsi 2: Via API/CLI**
- Gunakan Neon CLI: `neonctl projects create`
- Install CLI: `npm install -g neonctl`

#### B.2 Konfigurasi Project

Isi form dengan informasi berikut:

| Field | Value | Keterangan |
|-------|-------|------------|
| **Project Name** | `task-manager-app` | Nama project Anda (bisa diganti sesuai keinginan) |
| **Database Name** | `neondb` | Nama database default (bisa pakai default) |
| **Region** | `AWS / Asia Pacific (Singapore)` | Pilih region terdekat untuk latency rendah |
| **PostgreSQL Version** | `16` (atau latest) | Gunakan versi terbaru |

> [!IMPORTANT]
> **Region penting!** Pilih region terdekat dengan lokasi Anda atau user Anda:
> - Indonesia → Singapore (Asia Pacific)
> - US → US East atau US West
> - Europe → Europe (Frankfurt/London)

#### B.3 Klik Create Project

- Klik tombol **"Create Project"**
- Tunggu beberapa detik, Neon akan membuat database Anda
- Setelah selesai, Anda akan melihat **Connection Details**

---

## 🔑 Step 3: Mendapatkan Connection String

### 3.1 Lihat Connection Details

Setelah project dibuat, Anda akan melihat halaman dengan **Connection String**.

### 3.2 Copy Connection String

1. Di bagian **"Connection Details"**, Anda akan melihat dropdown dengan pilihan:
   - **Pooled connection** (Recommended untuk serverless)
   - **Direct connection**

2. **Pilih "Pooled connection"** untuk aplikasi Next.js/Vercel

3. Anda akan melihat connection string seperti ini:

```
postgresql://username:password@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

4. Klik tombol **"Copy"** untuk copy connection string

> [!WARNING]
> **JANGAN SHARE CONNECTION STRING INI!** String ini mengandung password database Anda. Simpan dengan aman.

### 3.3 Simpan Connection String

Simpan connection string ini di tempat aman (misalnya Notepad sementara). Anda akan menggunakannya nanti di file `.env.local`.

---

## 🛠️ Step 4: Membuat Database Schema

### 4.1 Buka SQL Editor

1. Di Neon Console, klik menu **"SQL Editor"** di sidebar kiri
2. Anda akan melihat editor SQL kosong

### 4.2 Jalankan SQL untuk Membuat Tabel

Copy dan paste SQL dari file `lib/init-db.sql` ke SQL Editor, atau copy SQL berikut:

```sql
-- Membuat tabel tasks
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Membuat index untuk query yang lebih cepat
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);

-- Insert sample data (opsional)
INSERT INTO tasks (title, description, status) VALUES
  ('Setup Neon Database', 'Konfigurasi database dan buat schema', 'completed'),
  ('Build Next.js App', 'Buat aplikasi dengan Next.js dan Neon', 'pending'),
  ('Deploy to Vercel', 'Deploy aplikasi ke production', 'pending');
```

### 4.3 Klik Run

1. Klik tombol **"Run"** atau tekan `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac)
2. Anda akan melihat pesan sukses: **"Success"** atau **"Query executed successfully"**

### 4.4 Verifikasi Tabel

Untuk memastikan tabel berhasil dibuat, jalankan query ini:

```sql
SELECT * FROM tasks;
```

Anda akan melihat 3 sample tasks yang sudah diinsert.

---

## 💻 Step 5: Setup Environment Variables untuk Localhost

### 5.1 Buat File `.env.local`

Di root folder project Anda, buat file baru bernama **`.env.local`**

### 5.2 Tambahkan Connection String

Buka file `.env.local` dan tambahkan:

```env
DATABASE_URL=postgresql://username:password@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

**Ganti dengan connection string Anda yang sudah di-copy di Step 3!**

### 5.3 Restart Development Server

Jika server sudah running (`npm run dev`), restart dengan:
1. Tekan `Ctrl+C` di terminal untuk stop
2. Jalankan lagi `npm run dev`

> [!NOTE]
> File `.env.local` tidak akan di-commit ke Git (sudah ada di `.gitignore`), jadi aman untuk development lokal.

---

## ☁️ Step 6: Setup Environment Variables untuk Vercel

### 6.1 Login ke Vercel

1. Buka **https://vercel.com**
2. Login dengan akun GitHub/Google/Email Anda

### 6.2 Import Project

1. Klik **"Add New..."** → **"Project"**
2. Import repository GitHub Anda (atau upload folder project)
3. Vercel akan auto-detect Next.js

### 6.3 Tambahkan Environment Variables

**SEBELUM deploy**, di halaman konfigurasi project:

1. Scroll ke bagian **"Environment Variables"**
2. Tambahkan variable:
   - **Key**: `DATABASE_URL`
   - **Value**: `postgresql://username:password@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require`
   - **Environment**: Pilih **Production**, **Preview**, dan **Development** (centang semua)

3. Klik **"Add"**

### 6.4 Deploy

1. Klik tombol **"Deploy"**
2. Tunggu beberapa menit
3. Setelah selesai, klik **"Visit"** untuk buka aplikasi Anda

---

## ✅ Step 7: Verifikasi Koneksi

### 7.1 Test di Localhost

1. Jalankan `npm run dev`
2. Buka browser: `http://localhost:3000`
3. Coba tambah task baru
4. Jika berhasil, berarti koneksi ke Neon sudah OK! ✅

### 7.2 Test di Vercel

1. Buka URL Vercel Anda (misalnya: `https://task-manager-app.vercel.app`)
2. Coba tambah task baru
3. Jika berhasil, deployment sukses! ✅

---

## 🔍 Monitoring Database

### Melihat Data di Neon Console

1. Buka Neon Console: **https://console.neon.tech**
2. Pilih project Anda
3. Klik **"SQL Editor"**
4. Jalankan query:

```sql
SELECT * FROM tasks ORDER BY created_at DESC;
```

Anda akan melihat semua tasks yang sudah dibuat dari aplikasi.

### Melihat Metrics

Di Neon Console, klik **"Monitoring"** untuk melihat:
- Query performance
- Storage usage
- Connection count
- Compute time

---

## 🆘 Troubleshooting

### Error: "Connection timeout"

**Penyebab**: Region terlalu jauh atau network issue

**Solusi**:
1. Cek internet connection
2. Ganti region ke yang lebih dekat
3. Pastikan firewall tidak block koneksi

### Error: "Password authentication failed"

**Penyebab**: Connection string salah atau expired

**Solusi**:
1. Copy ulang connection string dari Neon Console
2. Pastikan tidak ada spasi atau karakter tambahan
3. Reset password di Neon Console jika perlu

### Error: "Too many connections"

**Penyebab**: Terlalu banyak koneksi aktif (free tier limit)

**Solusi**:
1. Gunakan **Pooled connection** (bukan Direct)
2. Pastikan connection di-close setelah query
3. Upgrade ke paid plan jika perlu

### Data tidak muncul di aplikasi

**Solusi**:
1. Cek `.env.local` sudah benar
2. Restart dev server (`Ctrl+C` lalu `npm run dev`)
3. Cek SQL Editor apakah tabel ada
4. Cek browser console untuk error

---

## 📚 Resources Tambahan

- **Neon Documentation**: https://neon.tech/docs
- **Neon Discord Community**: https://discord.gg/neon
- **PostgreSQL Tutorial**: https://www.postgresql.org/docs/

---

## 🎉 Selesai!

Anda sudah berhasil setup Neon Database! Sekarang Anda bisa:
- ✅ Develop di localhost dengan database cloud
- ✅ Deploy ke Vercel tanpa setup database server
- ✅ Scale otomatis sesuai traffic
- ✅ Monitoring dan analytics built-in

**Happy coding! 🚀**
