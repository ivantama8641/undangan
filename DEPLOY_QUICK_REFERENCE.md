# ⚡ Quick Deploy Guide - Dari Nol sampai Live (15 menit)

## 🎯 Tujuan

Deploy aplikasi Undangan Digital ke internet **GRATIS** dalam **15 menit**

---

## 📍 Timeline

```
0:00  - Mulai
0:05  - GitHub setup done
0:10  - Code pushed
0:12  - Netlify connecting
0:15  - ✅ LIVE!
```

---

## 🔧 5 Langkah Mudah

### LANGKAH 1️⃣: GitHub Account (2 menit)

```
1. Buka: https://github.com
2. Klik "Sign up"
3. Isi email, username, password
4. Verify email
5. DONE ✅
```

### LANGKAH 2️⃣: Create Repository (1 menit)

```
1. Buka: https://github.com/new
2. Repository name: undangan
3. Klik "Create repository"
4. DONE ✅
```

### LANGKAH 3️⃣: Push Code (3 menit)

Copy-paste di PowerShell:

```powershell
cd C:\Users\snpf4\Documents\undangan

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/undangan.git
git push -u origin main
```

⚠️ **Ganti USERNAME dengan username GitHub Anda!**

Contoh: `https://github.com/snpf4/undangan.git`

### LANGKAH 4️⃣: Connect Netlify (2 menit)

```
1. Buka: https://netlify.com
2. Klik "Sign up with GitHub"
3. Authorize Netlify
4. Klik "Add new site" → "Import existing project"
5. Pilih repository "undangan"
6. Klik "Deploy"
7. DONE ✅
```

### LANGKAH 5️⃣: Wait & Celebrate (5 menit)

```
Tunggu 3-5 menit hingga status jadi "Published"
     ↓
Netlify memberikan URL: https://xxx.netlify.app
     ↓
Aplikasi LIVE! 🎉
```

---

## ✅ Verification

Setelah deploy:

- [ ] Buka URL dari Netlify
- [ ] Halaman muncul dengan benar
- [ ] Klik "Buat Undangan Baru"
- [ ] Isi form dan save
- [ ] Test semua fitur
- [ ] Share URL ke teman

---

## 🎉 Result

```
✅ Aplikasi live di internet
✅ URL bisa di-share ke siapa saja
✅ Gratis selamanya
✅ Auto-update (setiap push ke GitHub)
```

---

## ⚠️ Jika Error

### Error: "git: command not found"

→ Install Git: https://git-scm.com

### Error: "fatal: 'origin' does not appear"

→ Pastikan URL di `git remote add origin` benar!

### Error: "Build failed"

→ Lihat Netlify Deploy Logs untuk detail

### Error: ".next not found"

→ Check Netlify Site Settings:

- Build command: `npm run build`
- Publish directory: `.next`

---

## 📱 After Deploy

### Update aplikasi?

```powershell
# Edit file lokal
# Commit & push
git add .
git commit -m "Update"
git push
# Netlify otomatis deploy! 🚀
```

### Ingin custom domain?

→ Follow bagian "Custom Domain" di NETLIFY_DEPLOYMENT_GUIDE.md

### Ingin share undangan?

```
Buka aplikasi → Buat undangan → Publikasikan → Share link
```

---

## 🚀 Go Live Now!

**Siap? Let's do this! 💪**

1. Buat GitHub account
2. Create repository
3. Push code (copy-paste commands)
4. Connect ke Netlify
5. Done! 🎉

**Dalam 15 menit, aplikasi Anda sudah online!**

---

Untuk detail lengkap: Baca **NETLIFY_DEPLOYMENT_GUIDE.md**
