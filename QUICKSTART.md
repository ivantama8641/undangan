# Quick Start - Panduan Cepat Memulai

Selamat datang! Berikut adalah panduan singkat untuk memulai mengembangkan aplikasi Undangan Digital.

## 📦 Instalasi Dependencies

Pastikan Anda sudah di folder project:

```bash
npm install
```

Ini akan menginstall semua dependencies yang diperlukan:

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Zustand (state management)
- React Hot Toast (notifications)
- Dan lainnya

## 🚀 Menjalankan Development Server

```bash
npm run dev
```

Buka browser dan akses: **http://localhost:3000**

## 📁 Struktur File Penting

```
undangan/
├── pages/
│   ├── index.tsx              # Homepage
│   ├── create.tsx             # Buat undangan
│   ├── editor.tsx             # Editor undangan
│   ├── dashboard.tsx          # Dashboard user
│   ├── templates.tsx          # Galeri template
│   ├── login.tsx              # Login page
│   ├── register.tsx           # Daftar page
│   ├── undangan/[id].tsx      # Public undangan page
│   └── api/                   # API routes
├── components/                # Reusable components
├── lib/
│   ├── store.ts               # Zustand store
│   ├── types.ts               # TypeScript interfaces
│   └── utils.ts               # Utility functions
├── styles/
│   └── globals.css            # Global styles
└── public/                    # Static files
```

## 🎨 Fitur yang Sudah Diimplementasikan

### ✅ Frontend Completed

- [x] Landing page yang menarik
- [x] Template gallery dengan 5 pilihan design
- [x] Invitation editor dengan live preview
- [x] User dashboard untuk manage undangan
- [x] Public invitation page dengan RSVP form
- [x] Share modal untuk berbagi ke WhatsApp, Facebook, Email
- [x] Login dan Register pages
- [x] Responsive design untuk mobile dan desktop

### ✅ Components

- [x] Header dengan navigation
- [x] Footer dengan links
- [x] InvitationCard untuk display undangan
- [x] ShareModal untuk sharing features

### ✅ State Management

- [x] Zustand store untuk manage invitation state
- [x] Global utilities dan helper functions
- [x] Templates data

### ✅ Styling

- [x] Tailwind CSS dengan custom components
- [x] Color customization (primary, secondary, background)
- [x] Responsive layout
- [x] Custom animations dan transitions

## 🔌 Fitur yang Perlu Backend Integration

### API Endpoints Ready (Siap di-implement):

- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/invitations` - Ambil undangan
- `POST /api/invitations` - Buat undangan
- `PUT /api/invitations/[id]` - Update undangan
- `DELETE /api/invitations/[id]` - Hapus undangan
- `POST /api/rsvp` - Submit RSVP

## 📝 Template Yang Tersedia

1. **Elegant** - Desain elegan klasik (#e91e63)
2. **Modern** - Minimalis kontemporer (#667eea)
3. **Traditional** - Tradisional Jawa (#d4af37)
4. **Romantic** - Romantis dengan bunga (#ff69b4)
5. **Minimalist** - Sederhana bersih (#000000)

## 🛠️ Customization

### Mengubah Warna Utama

File: `tailwind.config.ts`

```typescript
colors: {
  primary: '#e91e63',      // Pink
  secondary: '#2c3e50',    // Dark blue
}
```

### Menambah Template Baru

File: `lib/utils.ts` - Update `INVITATION_TEMPLATES` array

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (default)
- **Tablet**: md (768px)
- **Desktop**: lg (1024px)

## 🎯 Workflow Pengembangan

### 1. Membuat Undangan

```
/ (home) → /templates → /create → /editor
```

### 2. Melihat Undangan

```
/dashboard → /undangan/[id] (public view)
```

### 3. Authentication

```
/login atau /register → /dashboard
```

## 💾 Environment Variables (.env.local)

```
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## 🐛 Common Issues & Solutions

### Issue: Port 3000 sudah digunakan

```bash
npm run dev -- -p 3001
```

### Issue: Dependencies tidak ter-install

```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors

```bash
npx tsc --noEmit
```

## 📚 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

## 🚀 Next Steps

1. **Run Development Server**

   ```bash
   npm run dev
   ```

2. **Explore Pages**

   - Homepage: http://localhost:3000
   - Templates: http://localhost:3000/templates
   - Create: http://localhost:3000/create
   - Dashboard: http://localhost:3000/dashboard

3. **Backend Integration** (Perlu dikerjakan):

   - Setup MongoDB connection
   - Implement authentication
   - Connect API endpoints
   - Add image upload functionality

4. **Testing**
   - Test semua pages
   - Test responsive design
   - Test form submissions
   - Test sharing features

## 📧 Contacting Creators

Jika ada pertanyaan atau butuh bantuan, silakan:

1. Cek DEVELOPMENT.md untuk detailed info
2. Review API documentation
3. Check component props di TypeScript files

---

**Happy Coding! 💍**

Selamat mengembangkan aplikasi Undangan Digital Anda!
