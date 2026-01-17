# Panduan Versi Fully Static - Undangan Digital

## 📋 Ringkasan

Aplikasi ini telah dikonversi menjadi **fully static** - tidak memerlukan backend server apapun. Semua data disimpan di browser menggunakan `localStorage`.

## ✨ Fitur Utama

### Data Storage

- ✅ **Penyimpanan Lokal**: Semua undangan disimpan di browser (localStorage)
- ✅ **Persistensi**: Data tetap ada meskipun browser ditutup
- ✅ **Export/Import**: Backup dan restore data sebagai JSON
- ✅ **Multi-Device**: Dapat disimpan di beberapa device (belum sinkronisasi cloud)

### Fungsionalitas Editor

- ✅ **Live Preview**: Lihat perubahan real-time
- ✅ **Simpan Otomatis**: Save ke localStorage dengan tombol
- ✅ **Publikasi**: Buat undangan dapat diakses publik
- ✅ **Download JSON**: Export untuk backup
- ✅ **Hapus Undangan**: Lepas data yang tidak perlu

### Public Invitation

- ✅ **Share URL**: Bagikan link ke tamu
- ✅ **RSVP Form**: Tamu bisa confirm kehadiran
- ✅ **Response Storage**: RSVP disimpan di localStorage

## 🚀 Setup & Deployment

### 1. Setup Lokal

```bash
# Install Node.js dari https://nodejs.org
# Pastikan npm tersedia

# Clone atau buka project folder
cd undangan

# Install dependencies
npm install

# Jalankan development server
npm run dev

# Akses di http://localhost:3000
```

### 2. Build untuk Production

```bash
# Build aplikasi statis
npm run build

# Hasilnya akan di folder .next/
# File-file siap untuk di-deploy ke hosting statis
```

### 3. Deployment ke GitHub Pages

```bash
# 1. Setup repository di GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/undangan.git
git push -u origin main

# 2. Di GitHub, buat action untuk build dan deploy
# File: .github/workflows/build.yml (lihat contoh di bawah)
```

**Workflow Action (.github/workflows/build.yml):**

```yaml
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v3
        with:
          name: app
          path: .next
```

### 4. Deployment ke Netlify

```bash
# 1. Drag & drop folder project ke Netlify
# Atau connect GitHub repository

# 2. Build settings:
# Build Command: npm run build
# Publish Directory: .next
# Node Version: 18

# 3. Deploy tombol akan muncul
```

### 5. Deployment ke Vercel

```bash
# 1. Login ke Vercel
npm install -g vercel
vercel login

# 2. Deploy
vercel

# 3. Ikuti instruksi di terminal
```

## 💾 Data Management

### localStorage Structure

```javascript
// Semua undangan disimpan dengan key ini:
localStorage.getItem("invitations"); // Returns JSON array

// RSVP responses:
localStorage.getItem("rsvpResponses"); // Returns JSON array

// Current editing invitation:
localStorage.getItem("currentInvitation"); // Returns JSON object
```

### Export Data

```javascript
// Di browser console atau melalui UI:
const data = localStorage.getItem("invitations");
const blob = new Blob([data], { type: "application/json" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "undangan_backup.json";
a.click();
```

### Import Data

```javascript
// Upload JSON file untuk restore data
// Fitur ada di Dashboard (tombol Import)
```

## 🔧 Configuration

### Environment Variables (.env.local)

Tidak ada variabel environment yang wajib untuk versi static.

### Package.json Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

## 📱 Browser Compatibility

| Browser | Support  |
| ------- | -------- |
| Chrome  | ✅ 90+   |
| Firefox | ✅ 88+   |
| Safari  | ✅ 14+   |
| Edge    | ✅ 90+   |
| IE 11   | ❌ Tidak |

## 🔐 Privacy & Security

- ✅ **Offline-First**: Semua data tetap di browser
- ✅ **No Server**: Tidak ada server yang menyimpan data pribadi
- ✅ **No Tracking**: Tidak ada analytics atau tracking pihak ketiga
- ✅ **Secure RSVP**: Response RSVP hanya disimpan lokal (bisa export untuk lihat)

**Catatan**: Untuk production, perlu backup data RSVP secara berkala ke server atau cloud storage.

## 📊 Architecture

```
┌─────────────────────────────────┐
│     Browser (Client-Side)       │
├─────────────────────────────────┤
│                                 │
│  ┌─────────────────────────────┐│
│  │   React Components          ││
│  │ - Editor                    ││
│  │ - Dashboard                 ││
│  │ - Public Invitation         ││
│  └─────────────────────────────┘│
│           ↑     ↓               │
│  ┌─────────────────────────────┐│
│  │   StorageManager (lib)      ││
│  │ - getAllInvitations()       ││
│  │ - saveInvitation()          ││
│  │ - deleteInvitation()        ││
│  └─────────────────────────────┘│
│           ↑     ↓               │
│  ┌─────────────────────────────┐│
│  │   localStorage API          ││
│  │ - invitations[]             ││
│  │ - rsvpResponses[]           ││
│  │ - currentInvitation         ││
│  └─────────────────────────────┘│
└─────────────────────────────────┘
```

## 🛠️ Development

### File Structure untuk Static Version

```
pages/
├── index.tsx              # Landing page
├── templates.tsx          # Template gallery
├── create.tsx             # Form create (save ke localStorage)
├── editor.tsx             # Editor (load/save dari localStorage)
├── dashboard.tsx          # Dashboard (load dari localStorage)
├── undangan/
│   └── [id].tsx           # Public view (load dari localStorage)
└── api/
    ├── (disabled/unused - fully static tidak butuh API)

lib/
├── storage.ts             # ⭐ StorageManager untuk localStorage
├── store.ts               # Zustand store (backup state)
├── types.ts               # TypeScript interfaces
└── utils.ts               # Utility functions

components/
├── Header.tsx
├── Footer.tsx
├── InvitationCard.tsx
└── ShareModal.tsx
```

### Key Functions - StorageManager

```typescript
// lib/storage.ts

StorageManager.getAllInvitations(): Invitation[]
// Return semua undangan yang tersimpan

StorageManager.getInvitation(id: string): Invitation | null
// Return undangan spesifik by ID

StorageManager.saveInvitation(invitation: Invitation): void
// Simpan atau update undangan

StorageManager.deleteInvitation(id: string): void
// Hapus undangan by ID

StorageManager.getCurrentInvitation(): Invitation | null
// Return undangan yang sedang di-edit

StorageManager.exportAsJSON(): void
// Download semua data sebagai JSON file

StorageManager.importFromJSON(file: File): Promise<boolean>
// Upload dan restore data dari JSON file

StorageManager.clearAll(): void
// Hapus semua data (dangerous!)
```

## 🚨 Troubleshooting

### Issue: Data hilang setelah refresh

**Solusi**: Gunakan export untuk backup regular. Atau gunakan cloud sync dengan localStorage (lihat localStorage-sync libraries).

### Issue: RSVP responses tidak terlihat

**Solusi**: RSVP disimpan di localStorage. Buka DevTools → Application → localStorage → cari `rsvpResponses`.

### Issue: localStorage penuh (quota exceeded)

**Solusi**:

- Kebanyakan data di invitation gallery
- Export & clear yang tidak perlu
- Atau upgrade ke IndexedDB (enhancement)

### Issue: Share link tidak berfungsi di live hosting

**Solusi**:

- Pastikan hosted di URL yang konsisten (misalnya: undangan.netlify.app)
- Format share URL: `https://domain.com/undangan/[id]`
- Test dengan QR code generator

## 📈 Future Enhancements

- [ ] Cloud Sync (Firebase/Supabase)
- [ ] PWA (offline access)
- [ ] IndexedDB (lebih storage)
- [ ] PDF export
- [ ] Guest list management
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Custom domain

## 📝 License

MIT - Free untuk penggunaan personal dan komersial

## 🤝 Support

Untuk issue atau feature request, buat GitHub issue atau hubungi tim.

---

**Version**: 1.0 - Fully Static
**Last Updated**: January 2024
**Framework**: Next.js 14, React 18, TypeScript
**Hosting**: Netlify, Vercel, GitHub Pages, atau static hosting apapun
