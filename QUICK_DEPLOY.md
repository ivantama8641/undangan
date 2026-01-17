# 🚀 Quick Deployment Guide

Panduan cepat untuk deploy aplikasi Undangan Digital yang fully static ke berbagai platform.

## Prerequisites

```bash
# 1. Install Node.js (jika belum)
# Download dari https://nodejs.org (v18 atau lebih tinggi)

# 2. Verify installation
node --version   # v18.0.0 atau lebih
npm --version    # 9.0.0 atau lebih

# 3. Install project dependencies
npm install
```

## Option 1: GitHub Pages (Gratis, Forever)

### Setup

```bash
# 1. Create GitHub repository (jangan initialize dengan readme)
# Buka https://github.com/new
# Repository name: undangan (atau nama favorit Anda)
# Jangan centang "Initialize this repository"
# Create repository

# 2. Push project ke GitHub
git init
git add .
git commit -m "Initial commit - undangan digital fully static"
git branch -M main
git remote add origin https://github.com/username/undangan.git
git push -u origin main

# 3. Enable GitHub Pages
# Settings → Pages → Source → Deploy from a branch
# Branch: main, Folder: /(root)
# Save

# 4. Create workflow untuk auto-build
mkdir -p .github/workflows
```

### Create `.github/workflows/build.yml`

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm ci

      - name: Build project
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

### Jalankan

```bash
git add .github/
git commit -m "Add GitHub Pages workflow"
git push

# Tunggu ~2-3 menit
# Cek di: https://github.com/username/undangan/actions
# Setelah selesai, akses: https://username.github.io/undangan
```

---

## Option 2: Netlify (Paling Mudah)

### Method A: Connect GitHub

```bash
# 1. Push ke GitHub terlebih dahulu (ikuti Option 1)
# 2. Buka https://netlify.com
# 3. Login dengan GitHub account
# 4. Click "New site from Git"
# 5. Select repository
# 6. Build settings:
#    Build Command: npm run build
#    Publish Directory: .next
#    Node Version: 18
# 7. Deploy!

# 8. Custom Domain (opsional)
# Domain settings → Add custom domain
```

### Method B: Direct Upload

```bash
# 1. Build aplikasi
npm run build

# 2. Install Netlify CLI
npm install -g netlify-cli

# 3. Deploy
netlify deploy --prod --dir=.next

# 4. Ikuti instruksi di terminal
```

---

## Option 3: Vercel (Paling Cepat)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy
vercel --prod

# 3. Atau connect GitHub:
# https://vercel.com/new
# Select GitHub repo
# Click Import
# Vercel auto-detect Next.js config
# Deploy!

# 4. Selesai! URL akan diberikan secara otomatis
```

---

## Option 4: Self-Hosted (VPS/Server Sendiri)

```bash
# 1. Build aplikasi
npm run build

# 2. Install PM2 untuk production
npm install -g pm2

# 3. Jalankan di server
pm2 start "npm start" --name "undangan"
pm2 save
pm2 startup

# 4. Setup nginx reverse proxy (optional)
# Location: /etc/nginx/sites-available/undangan
server {
    listen 80;
    server_name domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# 5. Enable SSL dengan Let's Encrypt
sudo certbot --nginx -d domain.com
```

---

## Testing Sebelum Deploy

```bash
# 1. Build test
npm run build

# 2. Preview production build
npm start
# Akses http://localhost:3000

# 3. Test di browser:
# - Buat undangan
# - Edit undangan
# - Lihat preview
# - Publikasikan
# - Buka public link
# - Test RSVP form
# - Download JSON
```

---

## Troubleshooting

### Build Error: "Cannot find module"

```bash
# Solusi: Clean install
rm -rf node_modules
rm package-lock.json
npm install
npm run build
```

### localhost:3000 not accessible

```bash
# Pastikan port 3000 tidak digunakan
# Windows:
netstat -ano | findstr :3000

# Linux/Mac:
lsof -i :3000

# Kill process jika perlu
kill -9 <PID>
```

### Data hilang setelah deploy

```bash
# Normalnya ini tidak terjadi (data di browser)
# Tapi jika ingin backup:
# Di dashboard: Download JSON
# Simpan file tersebut
# Sebelum clear browser, import kembali
```

---

## Monitoring & Maintenance

### GitHub Pages

- ✅ Auto-rebuild saat push
- ✅ FREE subdomain
- ✅ Custom domain support

### Netlify

- ✅ Auto-rebuild
- ✅ FREE SSL
- ✅ Analytics gratis
- ✅ Custom domain

### Vercel

- ✅ Auto-rebuild
- ✅ Edge locations (fast CDN)
- ✅ FREE analytics
- ✅ Custom domain

---

## Next Steps

1. **Setup Domain** (opsional)

   - Beli domain di Namecheap, GoDaddy, atau Cloudflare
   - Update nameserver ke hosting provider

2. **Custom Email** (opsional)

   - Setup email forwarding dari domain

3. **Analytics** (opsional)

   - Setup Google Analytics
   - Atau gunakan Netlify/Vercel analytics

4. **Backup Regular**
   - Download JSON data setiap minggu
   - Simpan di cloud storage

---

## Recommended Setup

Untuk production yang optimal, rekomendasi kami:

```
Frontend: Vercel atau Netlify
Domain: Namecheap atau Cloudflare
SSL: Auto dengan Vercel/Netlify
Backup: Manual export JSON atau GitHub repo
```

---

**Status**: Production Ready ✅
**Data Storage**: Browser localStorage (fully client-side)
**Scalability**: Unlimited (CDN-based)
**Cost**: FREE (gratis selamanya)
