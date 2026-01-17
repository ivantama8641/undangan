# 📸 Step-by-Step Visual Tutorial - Deploy ke Netlify

## 🎯 Objective

Deploy aplikasi Undangan Digital ke Netlify dan dapat URL publik

---

## 📌 Prerequisites

✅ Aplikasi sudah selesai di lokal  
✅ Semua file sudah ada di folder `c:\Users\snpf4\Documents\undangan`  
✅ PowerShell/Terminal siap

---

## 🟢 STEP 1: GitHub Account

### 1.1 Buka GitHub

```
Browser → https://github.com
```

Akan melihat halaman seperti ini:

```
┌─────────────────────────────┐
│  GitHub                     │
│  "Where the world builds    │
│   software"                 │
│                             │
│  [Sign up]  [Sign in]      │
└─────────────────────────────┘
```

### 1.2 Sign Up

Klik **[Sign up]**

```
┌─────────────────────────────┐
│  Create your GitHub account │
│                             │
│  [✓] Email: xxx@gmail.com  │
│  [✓] Password: ••••••••    │
│  [✓] Username: snpf4       │
│  [ ] Receive updates        │
│                             │
│  [Create account]           │
└─────────────────────────────┘
```

### 1.3 Verify Email

Cek email Anda → Klik link verifikasi

**Status**: ✅ GitHub Account Ready

---

## 🟢 STEP 2: Create Repository

### 2.1 Buka New Repo

```
Browser → https://github.com/new
```

### 2.2 Isi Form

```
┌──────────────────────────────────┐
│  Create a new repository         │
│                                  │
│  Repository name *               │
│  [ undangan                     ] │
│                                  │
│  Description                     │
│  [ Aplikasi undangan digital   ] │
│                                  │
│  ○ Public   ● Private           │
│                                  │
│  ☐ Initialize with README        │
│  ☐ Add .gitignore               │
│  ☐ Add license                  │
│                                  │
│  [Create repository]             │
└──────────────────────────────────┘
```

**PENTING**: Jangan centang "Initialize with README"!

### 2.3 Klik Create

```
Repository "undangan" created!

Quick setup — if you've done this kind of thing before
┌─────────────────────────────────────┐
│ git@github.com:USERNAME/undangan.git│
└─────────────────────────────────────┘
```

**Status**: ✅ Repository Created

---

## 🟢 STEP 3: Push Code ke GitHub

### 3.1 Buka PowerShell

```
Windows Key → "PowerShell" → Right-click → "Run as Administrator"
```

### 3.2 Navigate ke Folder Project

```powershell
cd C:\Users\snpf4\Documents\undangan
```

Output:

```
PS C:\Users\snpf4\Documents\undangan>
```

### 3.3 Initialize Git

```powershell
git init
```

Output:

```
Initialized empty Git repository in C:\Users\snpf4\Documents\undangan\.git\
```

### 3.4 Add All Files

```powershell
git add .
```

(No output = normal ✓)

### 3.5 Create First Commit

```powershell
git commit -m "Initial commit - Undangan Digital"
```

Output:

```
[main (root-commit) a1b2c3d] Initial commit - Undangan Digital
 50 files changed, 2000+ insertions(+)
 create mode 100644 package.json
 ...
```

### 3.6 Set Branch to Main

```powershell
git branch -M main
```

### 3.7 Add Remote Repository

⚠️ **PENTING: Ganti USERNAME dan REPO_NAME!**

```powershell
git remote add origin https://github.com/USERNAME/undangan.git
```

Contoh (jika username `snpf4`):

```powershell
git remote add origin https://github.com/snpf4/undangan.git
```

### 3.8 Push ke GitHub

```powershell
git push -u origin main
```

Output:

```
Enumerating objects: 50, done.
Counting objects: 100% (50/50), done.
Delta compression using up to 8 threads
Compressing objects: 100% (45/45), done.
Writing objects: 100% (50/50), 500 KiB | 1.5 MiB/s, done.
Total 50 (delta 15), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (15/15), done.
remote:
remote: Create a pull request for 'main' on GitHub by visiting:
remote:      https://github.com/USERNAME/undangan/pull/new/main
remote:
To https://github.com/USERNAME/undangan.git
 * [new branch]      main -> main
Branch 'main' is set up to track remote branch 'main' from 'origin'.
```

✅ **Code berhasil di-push!**

### 3.9 Verify di GitHub

Buka browser:

```
https://github.com/USERNAME/undangan
```

Seharusnya muncul semua file project Anda ✅

**Status**: ✅ Code di GitHub

---

## 🟢 STEP 4: Setup Netlify

### 4.1 Buka Netlify

```
Browser → https://netlify.com
```

Halaman:

```
┌──────────────────────────────┐
│  Netlify                     │
│  "Deploy your site in        │
│   seconds"                   │
│                              │
│  [Sign up]  [Sign in]       │
└──────────────────────────────┘
```

### 4.2 Sign Up dengan GitHub

Klik **[Sign up]** → Pilih **"Sign up with GitHub"**

```
Netlify akan meminta authorize:
"Authorize netlify by clicking authorize"

[Authorize netlify]
```

Klik **[Authorize netlify]**

Akan redirect ke Netlify dashboard

### 4.3 Add New Site

Di dashboard:

```
┌────────────────────────────────────┐
│  Create new site                   │
│                                    │
│  [✓] Connect to Git                │
│  [ ] Deploy manually               │
│                                    │
│  [Add new site]                   │
└────────────────────────────────────┘
```

Klik **[Add new site]** → Pilih **"Import an existing project"**

### 4.4 Select GitHub Repository

```
┌──────────────────────────────────┐
│  Connect to Git provider         │
│                                  │
│  [GitHub] [GitLab] [Bitbucket]  │
│                                  │
│  (Klik GitHub)                   │
└──────────────────────────────────┘
```

Klik **GitHub**

### 4.5 Choose Repository

Akan muncul daftar repositories:

```
┌──────────────────────────────────┐
│  Pick a repository               │
│                                  │
│  USERNAME/undangan    👈 Klik ini│
│  USERNAME/project2               │
│  USERNAME/project3               │
│                                  │
└──────────────────────────────────┘
```

Klik **USERNAME/undangan**

### 4.6 Configure Build Settings

```
┌──────────────────────────────────────┐
│  Site settings for undangan          │
│                                      │
│  Owner: USERNAME ✓                   │
│                                      │
│  Branch to deploy: main ✓            │
│                                      │
│  Build command: npm run build ✓      │
│                                      │
│  Publish directory: .next ✓          │
│                                      │
│  [Deploy site]                      │
└──────────────────────────────────────┘
```

**Verifikasi:**

- ✅ Build command = `npm run build`
- ✅ Publish directory = `.next`

Klik **[Deploy site]**

### 4.7 Wait for Deploy

Akan melihat status:

```
┌─────────────────────────────────┐
│  Deploy in progress...          │
│                                 │
│  🟡 Installing build tools      │
│  🟡 Building                    │
│  🟡 Optimizing                  │
│  ⏳ Publishing                  │
│                                 │
│  0:45 remaining...              │
└─────────────────────────────────┘
```

Tunggu 3-5 menit sampai status jadi:

```
┌─────────────────────────────────┐
│  ✅ Published                   │
│                                 │
│  Site URL:                      │
│  https://exciting-llama.netlify.app
│                                 │
│  [Visit site]                   │
└─────────────────────────────────┘
```

**Status**: ✅ Deploy Selesai!

---

## 🟢 STEP 5: Test Live Site

### 5.1 Buka URL

Klik **[Visit site]** atau copy-paste URL:

```
https://exciting-llama-abc123.netlify.app
```

### 5.2 Test Fitur

Halaman yang muncul:

```
┌──────────────────────────────────┐
│  💍 Undangan Digital             │
│                                  │
│  [Buat Undangan Baru]           │
│  [Lihat Template]               │
│  [Dashboard]                    │
│                                  │
│  👥 Dari username Github         │
└──────────────────────────────────┘
```

Test:

1. **Klik [Buat Undangan Baru]**

   ```
   Form akan muncul:
   - Nama Pria: [        ]
   - Nama Wanita: [      ]
   - Tanggal: [          ]
   - Lokasi: [           ]
   ```

2. **Isi form dan save**

   ```
   ✅ Data tersimpan di browser!
   ```

3. **Klik [Dashboard]**

   ```
   Undangan yang dibuat muncul di sini
   ```

4. **Test share undangan**
   ```
   Klik [Share] → Copy link
   Buka link di browser lain
   ✅ Public view muncul!
   ```

### 5.3 Celebrate! 🎉

```
✅ Aplikasi LIVE!
✅ Bisa di-akses dari mana saja!
✅ Bisa di-share ke siapa saja!
```

---

## 📋 Final Checklist

- [x] GitHub account dibuat
- [x] Repository dibuat
- [x] Code di-push ke GitHub
- [x] Netlify account dibuat
- [x] Repository di-connect ke Netlify
- [x] Deploy berhasil (status "Published")
- [x] URL didapat
- [x] Aplikasi di-test
- [x] Semua fitur berfungsi
- [x] Siap untuk di-share! 🎉

---

## 📱 Share dengan Dunia!

Sekarang Anda bisa share URL ini:

```
https://exciting-llama-abc123.netlify.app
```

Ke:

- ✅ WhatsApp
- ✅ Email
- ✅ Facebook
- ✅ Instagram
- ✅ Atau media sosial lainnya

Teman/keluarga bisa langsung buka dan membuat undangan! 🎊

---

## 🔄 Update Aplikasi (Selanjutnya)

Jika Anda mau update aplikasi:

```powershell
# 1. Edit file di lokal (VS Code)
# 2. Commit & push
git add .
git commit -m "Update: fitur baru"
git push

# 3. Netlify otomatis detect dan deploy ulang!
# Dalam 3-5 menit, perubahan sudah live!
```

---

## ❓ Pertanyaan?

Refer ke:

- **NETLIFY_DEPLOYMENT_GUIDE.md** → Detail lengkap
- **DEPLOY_QUICK_REFERENCE.md** → Quick reference
- **QUICK_DEPLOY.md** → Troubleshooting

---

**Selamat! Aplikasi Anda sudah live di internet! 🚀🎉**
