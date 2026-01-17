# ⚠️ Node.js Belum Terinstall

## Masalah

npm command tidak ditemukan. Ini berarti Node.js belum terinstall di sistem Anda.

## Solusi

### Langkah 1: Download Node.js

1. Buka https://nodejs.org/
2. Download LTS version (Long Term Support) - recommended untuk production
3. Pilih untuk Windows sistem Anda

### Langkah 2: Install Node.js

1. Jalankan installer yang sudah di-download
2. Ikuti wizard instalasi (next, next, install)
3. Pastikan opsi "Add to PATH" tercentang
4. Tunggu proses instalasi selesai
5. Restart computer (recommended)

### Langkah 3: Verifikasi Instalasi

Buka PowerShell baru dan jalankan:

```bash
node --version
npm --version
```

Jika berhasil, akan menampilkan versi Node.js dan npm.

### Langkah 4: Install Dependencies

Setelah Node.js terinstall, jalankan:

```bash
cd c:\Users\snpf4\Documents\undangan
npm install
```

Ini akan menginstall semua dependencies yang diperlukan (~500MB).

### Langkah 5: Jalankan Dev Server

```bash
npm run dev
```

Buka http://localhost:3000 di browser Anda.

---

## ✅ Setelah Dependencies Terinstall

Semua error merah akan hilang! ✨

Error-error yang terjadi sekarang adalah karena:

1. ✅ tsconfig.json sudah fixed
2. ⏳ Dependencies belum installed (zustand, uuid, react, @types/node)

Setelah npm install, semuanya akan berjalan dengan sempurna.

---

## 💡 Tips

- Install hanya perlu dilakukan sekali
- `node_modules/` folder akan dibuat otomatis (~300MB)
- Jangan commit `node_modules/` ke git (sudah ada di .gitignore)

---

**Setelah install, cek kembali error dengan membuka file di VS Code - semuanya akan hilang! 🎉**
