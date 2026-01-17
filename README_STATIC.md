# 🎊 Undangan Digital - Fully Static Version

Aplikasi web untuk membuat undangan pernikahan digital yang cantik dan interaktif. **Tidak memerlukan backend server** - semua data disimpan di browser Anda!

![Version](https://img.shields.io/badge/version-1.0-blue)
![Status](https://img.shields.io/badge/status-fully%20static-success)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Key Features

- ✅ **Fully Static** - Tidak butuh backend server
- ✅ **Offline First** - Bekerja tanpa internet setelah load awal
- ✅ **Live Preview** - Lihat perubahan real-time saat edit
- ✅ **5+ Templates** - Pilih template design favorit
- ✅ **RSVP Responses** - Tamu bisa confirm kehadiran
- ✅ **Share Links** - Bagikan ke WhatsApp, Email, atau Social Media
- ✅ **Data Export** - Backup & restore data sebagai JSON
- ✅ **Mobile Responsive** - Sempurna di semua perangkat
- ✅ **Zero Backend Costs** - Deploy ke GitHub Pages gratis

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ ([Download](https://nodejs.org))
- npm atau yarn

### Installation

```bash
# Clone atau copy project
cd undangan

# Install dependencies
npm install

# Jalankan development server
npm run dev

# Buka browser ke http://localhost:3000
```

### Penggunaan Dasar

1. **Buat Undangan**

   - Klik "Buat Undangan Baru" di homepage
   - Isi data pengantin (nama, tanggal, lokasi)
   - Pilih template favorit
   - Klik "Lanjutkan ke Editor"

2. **Edit & Customize**

   - Gunakan tab: Basic, Design, Content, Guests
   - Lihat preview real-time di sebelah kanan
   - Klik "Simpan" untuk save otomatis ke browser
   - Klik "Publikasikan" untuk buat public link

3. **Share ke Tamu**

   - Di Dashboard, klik "Share" pada undangan
   - Pilih platform (WhatsApp, Email, Copy Link)
   - Tamu buka link dan isi RSVP

4. **Lihat Responses**
   - RSVP responses disimpan di browser
   - Export sebagai JSON untuk backup
   - Atau lihat di Dashboard (soon)

## 📁 Project Structure

```
undangan/
├── pages/
│   ├── index.tsx              # Homepage
│   ├── templates.tsx          # Template gallery
│   ├── create.tsx             # Create form (save ke localStorage)
│   ├── editor.tsx             # Main editor (✅ updated)
│   ├── dashboard.tsx          # Dashboard (✅ updated)
│   └── undangan/
│       └── [id].tsx           # Public view (✅ updated)
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── InvitationCard.tsx
│   └── ShareModal.tsx
├── lib/
│   ├── storage.ts             # ⭐ StorageManager (KEY FILE)
│   ├── store.ts               # Zustand store
│   ├── types.ts               # TypeScript types
│   └── utils.ts               # Utilities
├── styles/
│   └── globals.css
├── public/
│   └── (static files)
└── (config files)
```

## 🏗️ Architecture

### Fully Static Architecture

```
Browser (Client-Side Only)
│
├─ React Components
│  ├─ Pages (editor, dashboard, public view)
│  └─ Components (header, cards, modals)
│
├─ StorageManager (lib/storage.ts)
│  ├─ getAllInvitations()
│  ├─ saveInvitation()
│  ├─ deleteInvitation()
│  ├─ exportAsJSON()
│  └─ importFromJSON()
│
└─ Browser Storage
   ├─ localStorage (invitations, rsvpResponses, currentInvitation)
   └─ No server connection needed!
```

### Benefits vs Traditional Backend

| Aspek           | Fully Static         | Traditional Backend     |
| --------------- | -------------------- | ----------------------- |
| **Server**      | ❌ None              | ✅ Needed               |
| **Database**    | Browser localStorage | Cloud database          |
| **Cost**        | Free CDN             | Paid hosting            |
| **Scalability** | Unlimited CDN        | Limited by server       |
| **Privacy**     | Full (no server)     | Partial (server stores) |
| **Speed**       | Very fast (no API)   | Slower (API calls)      |
| **Offline**     | ✅ Works             | ❌ No                   |

## 💾 Data Storage

### How It Works

Semua undangan Anda disimpan **langsung di browser** menggunakan localStorage:

```javascript
// Contoh data structure
{
  "invitations": [
    {
      "id": "uuid-1234",
      "title": "Pernikahan Budi & Siti",
      "groom": "Budi Santoso",
      "bride": "Siti Nurhaliza",
      "date": "2024-06-15",
      "time": "18:00",
      "location": "Gedung Pernikahan",
      "colors": { "primary": "#e91e63", ... },
      "published": true,
      "createdAt": "2024-01-10T10:00:00Z",
      "updatedAt": "2024-01-15T15:30:00Z"
    }
  ],
  "rsvpResponses": [
    {
      "invitationId": "uuid-1234",
      "name": "Agus Wijaya",
      "email": "agus@example.com",
      "attending": "yes",
      "submittedAt": "2024-06-01T10:00:00Z"
    }
  ]
}
```

### StorageManager API

File: `lib/storage.ts`

```typescript
// Get all invitations
StorageManager.getAllInvitations(): Invitation[]

// Get specific invitation
StorageManager.getInvitation(id: string): Invitation | null

// Save or update invitation
StorageManager.saveInvitation(invitation: Invitation): void

// Delete invitation
StorageManager.deleteInvitation(id: string): void

// Get current editing invitation
StorageManager.getCurrentInvitation(): Invitation | null

// Export all data as JSON file
StorageManager.exportAsJSON(): void

// Import data from JSON file
StorageManager.importFromJSON(file: File): Promise<boolean>

// Clear all data (dangerous!)
StorageManager.clearAll(): void
```

## 🚀 Deployment

### Option 1: Netlify (Recommended - Easiest)

```bash
# 1. Push to GitHub
git push origin main

# 2. Go to https://netlify.com
# 3. Click "New site from Git"
# 4. Connect GitHub repo
# 5. Build settings:
#    - Build command: npm run build
#    - Publish directory: .next
# 6. Deploy!

# Your site: https://yoursite.netlify.app
```

### Option 2: Vercel

```bash
npm install -g vercel
vercel --prod

# Auto-detects Next.js and deploys in 1 minute!
# Your site: https://yoursite.vercel.app
```

### Option 3: GitHub Pages

```bash
# 1. Push to GitHub
# 2. Settings → Pages → Deploy from branch (main)
# 3. Create .github/workflows/build.yml (see QUICK_DEPLOY.md)
# 4. Workflow auto-builds and deploys

# Your site: https://username.github.io/undangan
```

### Option 4: Self-Hosted (VPS)

```bash
npm run build
npm start

# Or use PM2 for production
pm2 start "npm start" --name "undangan"
```

📖 **Detailed Guide**: See [QUICK_DEPLOY.md](QUICK_DEPLOY.md)

## 🔒 Privacy & Security

✅ **Complete Privacy**

- All data stays in **your browser**
- No server sees your data
- No cloud storage by default
- Fully offline after first load

✅ **Security Features**

- HTTPS-only deployment
- No tracking or analytics
- No third-party integrations
- Source code is open (audit anytime)

⚠️ **Important Notes**

- RSVP responses are **local only**
- Backup JSON files for important data
- Use export feature regularly
- Clear browser data = data is gone

## 📱 Browser Support

| Browser | Min Version | Status           |
| ------- | ----------- | ---------------- |
| Chrome  | 90          | ✅ Full          |
| Firefox | 88          | ✅ Full          |
| Safari  | 14          | ✅ Full          |
| Edge    | 90          | ✅ Full          |
| IE      | Any         | ❌ Not supported |

## 🛠️ Development

### Available Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Tech Stack

- **Frontend Framework**: Next.js 14
- **UI Library**: React 18
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand 4
- **Storage**: Browser localStorage
- **Notifications**: React Hot Toast 2
- **ID Generation**: UUID v4

### Add Custom Template

1. Edit `lib/utils.ts`
2. Add to `TEMPLATES` array:

```typescript
{
  id: "my-template",
  name: "My Template",
  description: "Custom design",
  icon: "🎨"
}
```

3. Update component to render new template

### Change Styling

- Colors: Edit `tailwind.config.ts`
- Fonts: Edit `styles/globals.css`
- Components: Edit individual `.tsx` files

## 📚 Documentation

- [Static Version Guide](STATIC_VERSION_GUIDE.md) - Detailed architecture & features
- [Quick Deploy Guide](QUICK_DEPLOY.md) - Step-by-step deployment
- [File Structure](FILE_STRUCTURE.md) - Project organization
- [API Docs](API.md) - API reference (not used in static version)
- [Changelog](CHANGELOG.md) - Version history

## 🎓 How It Works (For Developers)

### Data Flow

```
1. User creates undangan
   ↓
2. Form data → StorageManager.saveInvitation()
   ↓
3. Data saved to localStorage
   ↓
4. Component re-renders with new data
   ↓
5. User sees updated preview
```

### Public Invitation Flow

```
1. User publishes undangan
   ↓
2. Public link generated: /undangan/[id]
   ↓
3. Share link with guests (WhatsApp, Email, etc)
   ↓
4. Guest opens link
   ↓
5. Page loads undangan from localStorage (if same browser)
   OR shows public view with RSVP form
   ↓
6. Guest fills RSVP form
   ↓
7. Response saved to their browser localStorage
   ↓ (or to your server if you add backend later)
```

### Adding Backend (Future)

Untuk production dengan RSVP responses yang aman:

```typescript
// Update pages/undangan/[id].tsx
const handleRSVPSubmit = async (e) => {
  // Instead of localStorage:
  // const response = await fetch('/api/rsvp', {
  //   method: 'POST',
  //   body: JSON.stringify(rsvpData)
  // })

  // For now, still using localStorage
  localStorage.setItem('rsvpResponses', JSON.stringify(...))
}
```

## 🐛 Troubleshooting

### Q: Data hilang setelah refresh

A: Data seharusnya ada di localStorage. Cek DevTools:

```
F12 → Application → Storage → localStorage
Cari key "invitations"
```

### Q: "localStorage is not defined" error

A: Error ini muncul di server-side rendering. Solusi:

```typescript
if (typeof window !== "undefined") {
  // Gunakan localStorage di sini
}
```

### Q: Storage penuh (quota exceeded)

A: Browser localStorage biasanya 5-10MB. Untuk hapus:

```javascript
// Di browser console:
localStorage.clear();
// Atau export dulu, terus bersihkan old items
```

### Q: Can't share link to guests

A:

- Pastikan undangan sudah di-publish
- Gunakan full domain (tidak localhost)
- Format URL: `https://yourdomain.com/undangan/[id]`

### Q: RSVP responses tidak terlihat

A: Responses disimpan di localStorage dengan key `rsvpResponses`

```javascript
// Di console:
JSON.parse(localStorage.getItem("rsvpResponses"));
```

## 📈 Future Roadmap

- [ ] PWA support (Install as app)
- [ ] Cloud sync (Firebase/Supabase)
- [ ] PDF export
- [ ] Email reminders (with backend)
- [ ] Guest messaging
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Custom domain support
- [ ] Video background
- [ ] Guest list import from CSV

## 🤝 Contributing

Contributions, issues, dan feature requests sangat welcome!

```bash
# Fork repository
# Create feature branch
git checkout -b feature/amazing-feature

# Commit
git commit -m "Add amazing feature"

# Push
git push origin feature/amazing-feature

# Create Pull Request
```

## 📝 License

MIT License - Free untuk personal dan commercial use

Lihat [LICENSE](LICENSE) untuk detail

## 🙏 Credits

Terinspirasi dari:

- our-wedding.link
- akad.in
- Minted
- dan platform undangan digital lainnya

## 💬 Support & Contact

- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/undangan/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/undangan/discussions)
- 📧 **Email**: [your-email@example.com]

## ❤️ Acknowledgments

Dibuat dengan passion untuk membuat momen spesial Anda lebih memorable dan shareable dengan semua orang terkasih.

---

**Version**: 1.0 - Fully Static ✅  
**Status**: Production Ready  
**Last Updated**: January 2024

Made with ❤️ for special moments.
