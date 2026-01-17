# 🚀 Tutorial Lengkap: Deploy Undangan Digital ke Netlify

**Waktu**: ~15 menit  
**Biaya**: GRATIS  
**Hasil**: Aplikasi live di internet! 🎉

---

## 📋 Apa yang Akan Kita Lakukan

1. Buat GitHub account (jika belum punya)
2. Buat repository GitHub
3. Push code ke GitHub
4. Buat Netlify account
5. Connect Netlify ke GitHub
6. Deploy aplikasi
7. Test live site
8. Share dengan dunia!

---

## PART 1: Setup GitHub (5 menit)

### Step 1.1: Buat GitHub Account

**Jika Anda sudah punya GitHub account, skip ke Step 1.3**

1. Buka: https://github.com
2. Klik **"Sign up"**
3. Masukkan email Anda
4. Klik **"Create account"**
5. Isi username (contoh: `snpf4-undangan`)
6. Isi password (minimal 8 karakter)
7. Pilih email preferences (boleh skip)
8. Klik **"Create account"**
9. Verify email di inbox Anda
10. Done! ✅

### Step 1.2: Set Git Username (Local Machine)

Di PowerShell, jalankan:

```powershell
git config --global user.name "Nama Anda"
git config --global user.email "email@anda.com"
```

Ganti dengan nama dan email yang real!

### Step 1.3: Verify Git Installed

```powershell
git --version
```

Seharusnya muncul versi (contoh: `git version 2.40.0.windows.1`)

Jika error, install Git dari: https://git-scm.com

---

## PART 2: Push Code ke GitHub (5 menit)

### Step 2.1: Buat Repository di GitHub

1. Buka: https://github.com/new
2. Isi form:
   - **Repository name**: `undangan` (atau nama lain)
   - **Description**: "Aplikasi undangan digital"
   - **Public** atau **Private** (pilih sesuai preferensi)
   - **Jangan** centang "Initialize this repository with..."
3. Klik **"Create repository"**

**Sekarang Anda akan melihat instruksi di GitHub. SKIP - kita akan manual.**

### Step 2.2: Push Code dari Local ke GitHub

Di PowerShell, masuk folder project:

```powershell
cd C:\Users\snpf4\Documents\undangan
```

Kemudian jalankan perintah ini satu per satu:

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Commit dengan pesan
git commit -m "Initial commit - Undangan Digital Fully Static"

# Ganti branch ke main
git branch -M main

# Add remote repository (ganti USERNAME dan REPO_NAME!)
git remote add origin https://github.com/USERNAME/undangan.git

# Push ke GitHub
git push -u origin main
```

**⚠️ PENTING: Ganti:**

- `USERNAME` → username GitHub Anda
- `undangan` → nama repository Anda (harus sama dengan Step 2.1)

**Contoh (jika username `snpf4` dan repo `undangan`):**

```powershell
git remote add origin https://github.com/snpf4/undangan.git
```

### Step 2.3: Verify Push Berhasil

1. Buka https://github.com/USERNAME/undangan (ganti USERNAME)
2. Seharusnya muncul semua file project Anda ✅

Jika error saat push:

```
fatal: 'origin' does not appear to be a 'git' repository
```

Cek apakah perintah `git remote add origin` benar-benar dijalankan.

---

## PART 3: Setup Netlify (3 menit)

### Step 3.1: Buat Netlify Account

1. Buka: https://netlify.com
2. Klik **"Sign up"** (pilih **"Sign up with GitHub"**)
3. Authorize Netlify untuk akses GitHub
4. Done! ✅

### Step 3.2: Connect Repository

Setelah login ke Netlify:

1. Di dashboard, klik **"Add new site"** → **"Import an existing project"**
2. Pilih GitHub
3. Authorize Netlify (jika diminta)
4. Cari repository **`undangan`** (atau nama repo Anda)
5. Klik repository tersebut
6. Netlify akan menampilkan build settings:

### Step 3.3: Configure Build Settings

Pastikan pengaturan ini sudah benar:

| Setting               | Value                |
| --------------------- | -------------------- |
| **Owner**             | Username GitHub Anda |
| **Branch to deploy**  | `main`               |
| **Build command**     | `npm run build`      |
| **Publish directory** | `.next`              |

**Jika sudah benar, klik "Deploy site"** 🚀

### Step 3.4: Tunggu Deploy

Netlify akan:

1. Pull code dari GitHub ✓
2. Install Node.js ✓
3. Install dependencies (`npm install`) ✓
4. Build aplikasi (`npm run build`) ✓
5. Deploy ke CDN ✓

**Proses ini butuh 3-5 menit. Tunggu sampai status jadi "Published" ✅**

---

## PART 4: Lihat Hasil Deploy (1 menit)

### Step 4.1: Get Your URL

Setelah deploy selesai, Netlify akan memberi URL:

```
https://exciting-llama-abc123.netlify.app
```

(URL unik untuk setiap deploy)

### Step 4.2: Test Aplikasi

1. Klik URL tersebut atau copy-paste ke browser
2. Seharusnya muncul halaman Undangan Digital ✅
3. Test fitur-fitur:
   - Buat undangan baru
   - Edit data
   - Lihat preview
   - Share link
   - Isi RSVP form

**Jika semua berfungsi, selamat! Deploy berhasil! 🎉**

---

## PART 5: Custom Domain (Optional - 5 menit)

Jika Anda ingin custom domain (contoh: `undangan.com`):

### Step 5.1: Beli Domain

1. Beli domain di:
   - Namecheap.com
   - GoDaddy.com
   - Cloudflare.com
   - Atau domain registrar lainnya

2. Catat nameserver lama (untuk referensi)

### Step 5.2: Connect ke Netlify

1. Di Netlify dashboard, klik **"Site settings"**
2. Go to **"Domain management"**
3. Klik **"Add domain"**
4. Masukkan domain Anda
5. Netlify akan menunjukkan nameserver baru
6. Update nameserver di registrar domain Anda
7. Tunggu 24-48 jam untuk propagasi

**Selesai!** Domain Anda sekarang pointing ke Netlify ✅

---

## PART 6: Update Aplikasi (After Deploy)

Setelah deploy, jika Anda ingin update aplikasi:

### Workflow Update:

```powershell
# 1. Edit file di VS Code (lokal)
# Edit pages/editor.tsx (contoh)

# 2. Commit & push ke GitHub
git add .
git commit -m "Update: tambah fitur baru"
git push

# 3. Netlify otomatis detect push
# Dan otomatis build & deploy ulang!
```

**Setiap kali Anda push ke GitHub, Netlify otomatis update!** 🔄

---

## PART 7: Troubleshooting

### Error 1: "Build failed"

**Solusi:**

1. Buka Netlify dashboard
2. Lihat **"Deploy logs"** (click untuk detail error)
3. Baca error message
4. Fix di local, push lagi

**Contoh error:**

- `Cannot find module` → Jalankan `npm install` lokal dulu
- `Port in use` → Berarti ada conflict, coba port lain

### Error 2: "Cannot find package.json"

**Solusi:**

- Pastikan `package.json` ada di root folder
- Jangan di subfolder
- Periksa di GitHub: https://github.com/USERNAME/undangan/blob/main/package.json

### Error 3: "502 Bad Gateway"

**Solusi:**

- Netlify sedang rebuild
- Tunggu beberapa menit
- Refresh halaman
- Check Netlify status: https://status.netlify.com

### Error 4: ".next folder not found"

**Solusi:**

- Pastikan build command benar: `npm run build`
- Pastikan publish directory benar: `.next`
- Cek di Netlify Site Settings → Build & deploy

### Mau lihat logs detail?

1. Di Netlify dashboard, klik **"Deploys"**
2. Pilih deploy yang fail
3. Klik **"Deploy log"**
4. Scroll down untuk lihat error detail

---

## PART 8: Share Aplikasi

### Option 1: Share Link Langsung

```
https://yoursite.netlify.app
```

**Bagikan ke teman melalui:**

- WhatsApp
- Email
- Facebook
- Instagram
- Atau media sosial lainnya

### Option 2: Generate QR Code

1. Buka: https://qrcode.is
2. Paste URL Netlify Anda
3. Generate QR code
4. Print dan share! 📱

### Option 3: Create Undangan

1. Buka aplikasi Anda
2. Buat undangan baru
3. Isi data pengantin
4. Publish
5. Share link undangan ke tamu
6. Tamu bisa buka dan isi RSVP! 💍

---

## 📊 Checklist Final

- [ ] GitHub account dibuat
- [ ] Git diinstall dan dikonfigurasi
- [ ] Repository dibuat di GitHub
- [ ] Code di-push ke GitHub
- [ ] Netlify account dibuat
- [ ] Repository di-connect ke Netlify
- [ ] Deploy berhasil (status "Published")
- [ ] URL didapat (https://yoursite.netlify.app)
- [ ] Aplikasi di-test di live URL
- [ ] Fitur-fitur berfungsi dengan baik
- [ ] Link di-share ke teman/keluarga

---

## 🎯 Quick Reference

### Perintah Git yang Penting

```powershell
# Sebelum push, jalankan:
git status                    # Lihat file yang berubah
git add .                     # Add semua file
git commit -m "pesan"         # Commit dengan pesan
git push                      # Push ke GitHub

# Jika ada error saat push:
git pull                      # Pull update dari remote
git push                      # Push lagi
```

### URL Penting

| Hal           | URL                                  |
| ------------- | ------------------------------------ |
| GitHub        | https://github.com                   |
| Netlify       | https://netlify.com                  |
| Aplikasi Anda | https://yoursite.netlify.app         |
| GitHub Repo   | https://github.com/USERNAME/undangan |

---

## 💡 Tips & Tricks

### Tip 1: Cepat Update

```powershell
# Shortcut untuk commit & push:
git add . && git commit -m "Update" && git push
```

### Tip 2: Lihat History Deploy

1. Di Netlify, klik **"Deploys"**
2. Lihat semua deploy history
3. Bisa rollback ke deploy sebelumnya jika perlu

### Tip 3: Monitor Performance

- Netlify punya built-in analytics
- Lihat berapa banyak orang akses aplikasi Anda
- Di Netlify dashboard → **"Analytics"**

### Tip 4: Setup Notifications

1. Di Netlify → Site settings → Build & deploy
2. Enable **"Deploy notifications"**
3. Pilih Slack atau Email
4. Dapat notifikasi setiap ada deploy

---

## ❓ FAQ

**Q: Berapa biaya Netlify?**  
A: GRATIS untuk production! Ada plan berbayar untuk advanced features.

**Q: Berapa lama deploy pertama?**  
A: 3-5 menit (Netlify build Node.js + install + build + deploy).

**Q: Apakah data saya aman?**  
A: Ya! Data disimpan di browser user, bukan di server Netlify.

**Q: Apa hubungan GitHub dengan Netlify?**  
A: GitHub adalah storage code, Netlify adalah hosting. Netlify otomatis pull dari GitHub dan deploy.

**Q: Bisakah saya edit file langsung di Netlify?**  
A: Tidak. Edit di lokal → push ke GitHub → Netlify otomatis deploy.

**Q: Apakah bisa undo deploy?**  
A: Ya! Di Netlify Deploys tab, klik deploy lama dan klik "Restore".

**Q: Berapa storage maksimal?**  
A: Unlimited! Netlify tidak ada batasan storage/bandwidth untuk free tier.

**Q: Apakah bisa gunakan domain sendiri?**  
A: Ya! Tapi harus beli domain dulu (separate dari Netlify).

---

## 🚀 Sekarang Mulai!

**Ikuti tahapan di atas dan dalam 15 menit, aplikasi Anda sudah live!**

### Quick Start:

1. **Buat GitHub account** (jika belum): https://github.com/signup
2. **Push code**:
   ```powershell
   cd C:\Users\snpf4\Documents\undangan
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/undangan.git
   git push -u origin main
   ```
3. **Deploy ke Netlify**: https://netlify.com
4. **Share URL** dengan teman! 🎉

---

## 📞 Support

Jika ada error, cek:

1. **Netlify Deploy Logs** → Click deploy → View logs
2. **GitHub Issues** → Cek apakah ada masalah umum
3. **Stack Overflow** → Search error message

---

**Good luck! Deploy dengan lancar! 🚀**

Beri tahu saya URL aplikasi Anda setelah deploy! 🎉
