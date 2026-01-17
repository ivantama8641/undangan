## 📦 Installation Guide - Undangan Digital

### Prerequisites

Pastikan Anda sudah install:

- **Node.js** v16 or higher
- **npm** v8 or higher (atau yarn/pnpm)

### 1. Clone / Setup Project

Jika belum ada, buka folder project:

```bash
cd c:\Users\snpf4\Documents\undangan
```

### 2. Install Dependencies

Pilih salah satu sesuai package manager Anda:

#### Using npm

```bash
npm install
```

#### Using yarn

```bash
yarn install
```

#### Using pnpm

```bash
pnpm install
```

### 3. Environment Setup

Buat file `.env.local` (sudah ada dalam project):

```bash
# File sudah tersedia, cukup edit sesuai kebutuhan Anda
```

Atau buat manual:

```bash
# Linux/Mac
cp .env.local .env.local

# Windows PowerShell
Copy-Item .env.local .env.local
```

### 4. Start Development Server

```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
```

Aplikasi akan berjalan di: **http://localhost:3000**

### 5. Verify Installation

Buka browser dan cek halaman berikut:

- [ ] http://localhost:3000 - Homepage
- [ ] http://localhost:3000/templates - Templates
- [ ] http://localhost:3000/create - Create undangan
- [ ] http://localhost:3000/dashboard - Dashboard
- [ ] http://localhost:3000/login - Login

Semua halaman seharusnya load dengan baik tanpa error.

---

## 🔧 Common Issues & Solutions

### Issue 1: "npm: command not found"

**Solution**: Install Node.js dari https://nodejs.org/

### Issue 2: Port 3000 already in use

**Solution**:

```bash
# Jalankan di port lain
npm run dev -- -p 3001
```

### Issue 3: Module not found errors

**Solution**:

```bash
# Delete node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: TypeScript errors

**Solution**:

```bash
# Check TypeScript errors
npx tsc --noEmit

# Fix if possible
npm install
```

### Issue 5: Styling not showing

**Solution**:

```bash
# Restart dev server
npm run dev
```

---

## 📂 Folder Structure After Installation

```
undangan/
├── node_modules/          # Dependencies (auto-created)
├── pages/                 # ✅
├── components/            # ✅
├── lib/                   # ✅
├── styles/                # ✅
├── public/                # ✅
├── .next/                 # Cache (auto-created)
├── .git/                  # Git repo (jika ada)
├── package.json           # ✅
├── package-lock.json      # ✅
├── tsconfig.json          # ✅
└── ...
```

---

## 🚀 Build for Production

```bash
# Build project
npm run build

# Test production build locally
npm run start
```

---

## 📊 System Requirements

### Minimum

- RAM: 2GB
- Storage: 500MB
- Node: v16 LTS

### Recommended

- RAM: 4GB+
- Storage: 1GB+
- Node: v18+ LTS

---

## ✅ Verification Checklist

Setelah instalasi berhasil, verify:

- [ ] `npm install` selesai tanpa error
- [ ] `.next` folder ter-generate
- [ ] `npm run dev` berjalan
- [ ] Aplikasi accessible di http://localhost:3000
- [ ] All pages load (homepage, templates, dashboard, dll)
- [ ] No console errors (buka DevTools)
- [ ] Responsive design works (mobile view)

---

## 🎯 Next Steps

1. ✅ Instalasi dependencies
2. ✅ Jalankan development server
3. 📖 Baca QUICKSTART.md
4. 🎨 Explore halaman dan components
5. 💻 Mulai development

---

## 📞 Help

Jika ada masalah:

1. Buka VS Code terminal
2. Check error message
3. Google error message atau konsultasi documentation
4. Lihat README.md atau DEVELOPMENT.md

---

**Happy Coding! 🎉**
