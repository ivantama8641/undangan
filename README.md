# Undangan Digital - Aplikasi Web Pembuatan Undangan Pernikahan

Aplikasi web modern untuk membuat, menyesuaikan, dan membagikan undangan pernikahan digital dengan mudah. Terinspirasi dari platform seperti our-wedding.link dan akad.in.

## Fitur Utama

✨ **Template Indah**

- 5+ template siap pakai (Elegant, Modern, Traditional, Romantic, Minimalist)
- Dapat disesuaikan sepenuhnya dengan warna dan font

📝 **Editor Intuitif**

- Drag-and-drop interface yang mudah digunakan
- Live preview untuk melihat perubahan secara real-time
- Customization penuh untuk teks, warna, dan gambar

📸 **Multimedia Support**

- Upload foto pengantin dan galeri
- Tambahkan musik latar
- Video pengantin (coming soon)

💬 **RSVP Interaktif**

- Form RSVP yang mudah digunakan untuk tamu
- Tracking respons kehadiran secara real-time
- Export data tamu ke Excel

📊 **Analytics Dashboard**

- Lihat jumlah views undangan
- Monitor RSVP responses
- Track share statistics

🔗 **Mudah Dibagikan**

- Custom URL untuk setiap undangan
- Share ke WhatsApp, Facebook, Email
- QR Code untuk undangan fisik

🔐 **User Management**

- Registrasi dan login mudah
- Manajemen multiple undangan
- Privacy dan security terjamin

## Tech Stack

- **Frontend**: React 18 + Next.js 14 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Notifications**: React Hot Toast
- **Database**: MongoDB (ready for integration)
- **Authentication**: JWT (ready for integration)

## Struktur Project

```
undangan/
├── components/          # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── InvitationCard.tsx
│   └── ShareModal.tsx
├── pages/              # Next.js pages
│   ├── _app.tsx
│   ├── _document.tsx
│   ├── index.tsx       # Home page
│   ├── create.tsx      # Create invitation
│   ├── editor.tsx      # Invitation editor
│   ├── dashboard.tsx   # User dashboard
│   ├── templates.tsx   # Template gallery
│   ├── login.tsx
│   ├── register.tsx
│   ├── api/            # API routes
│   │   ├── auth/
│   │   │   ├── login.ts
│   │   │   └── register.ts
│   │   ├── invitations/
│   │   │   ├── index.ts
│   │   │   └── [id].ts
│   │   └── rsvp.ts
│   └── undangan/
│       └── [id].tsx    # Public invitation page
├── lib/
│   ├── store.ts        # Zustand store
│   ├── types.ts        # TypeScript types
│   └── utils.ts        # Utility functions
├── styles/
│   └── globals.css     # Global styles
└── public/             # Static files
```

## Cara Memulai

### Prasyarat

- Node.js 16+
- npm atau yarn

### Instalasi

1. Clone repository (atau buka di VS Code)

```bash
cd undangan
```

2. Install dependencies

```bash
npm install
```

3. Setup environment variables

```bash
cp .env.local.example .env.local
# Edit .env.local dengan konfigurasi Anda
```

4. Jalankan development server

```bash
npm run dev
```

5. Buka browser dan akses http://localhost:3000

## Panduan Penggunaan

### 1. Membuat Undangan Baru

- Klik tombol "Buat Undangan Sekarang" di home page
- Pilih template yang sesuai
- Isi informasi pengantin (nama, tanggal, lokasi)

### 2. Mengedit Undangan

- Di halaman editor, gunakan tab untuk mengubah:
  - **Basic**: Informasi dasar (nama, tanggal, lokasi)
  - **Design**: Warna dan tema
  - **Content**: Teks custom dan pesan RSVP
  - **Guests**: Manajemen daftar tamu
- Lihat preview di panel kanan

### 3. Membagikan Undangan

- Klik tombol "Bagikan" di dashboard
- Pilih metode sharing (WhatsApp, Facebook, Email, atau copy link)
- Bagikan ke tamu melalui media yang diinginkan

### 4. Tracking RSVP

- Buka dashboard untuk melihat statistik
- Monitor jumlah views dan RSVP responses
- Export data tamu jika diperlukan

## API Documentation

### Authentication

- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Registrasi user baru

### Invitations

- `GET /api/invitations` - Ambil semua undangan user
- `POST /api/invitations` - Buat undangan baru
- `GET /api/invitations/[id]` - Ambil undangan spesifik
- `PUT /api/invitations/[id]` - Update undangan
- `DELETE /api/invitations/[id]` - Hapus undangan

### RSVP

- `POST /api/rsvp` - Submit RSVP response

## Fitur Mendatang

- 🎥 Video support untuk undangan
- 💳 Payment gateway integration (Midtrans, Stripe)
- 📱 Mobile app (React Native)
- 🌐 Multi-language support
- 📧 Email automation untuk remind RSVP
- 🎁 Gift registry integration
- 📅 Google Calendar integration
- 🗺️ Map integration untuk lokasi acara

## Deployment

### Vercel (Recommended)

1. Push code ke GitHub
2. Connect repository ke Vercel
3. Deploy dengan 1 klik

### Docker

```bash
docker build -t undangan .
docker run -p 3000:3000 undangan
```

## Environment Variables

```
NEXT_PUBLIC_BASE_URL         # Base URL aplikasi
API_URL                      # API URL
DATABASE_URL                 # MongoDB connection string
JWT_SECRET                   # JWT secret key
SMTP_HOST                    # Email SMTP host
SMTP_PORT                    # Email SMTP port
SMTP_USER                    # Email user
SMTP_PASSWORD                # Email password
STORAGE_TYPE                 # local atau cloud
STORAGE_PATH                 # Path untuk storage local
```

## Kontribusi

Kami menerima kontribusi! Silakan:

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## License

MIT License - lihat file LICENSE untuk detail

## Support

Untuk bantuan atau pertanyaan:

- Email: support@undangan-digital.com
- WhatsApp: +62 XXX XXXX XXXX
- Website: https://undangan-digital.com

## Changelog

### v1.0.0 (Current)

- ✅ Home page dengan landing page yang menarik
- ✅ 5 template siap pakai
- ✅ Editor undangan interaktif
- ✅ Dashboard user
- ✅ Public invitation page dengan RSVP
- ✅ Share functionality
- ✅ Authentication (UI ready, backend todo)

---

**Dibuat dengan ❤️ untuk membuat momen spesial Anda lebih berkesan**
