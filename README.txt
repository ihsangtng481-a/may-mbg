===============================================
  UNTUK KAMU 🌸 — Panduan Penggunaan
===============================================

STRUKTUR FOLDER
───────────────
project/
├── index.html          ← File utama (buka ini di browser)
├── css/
│   └── style.css       ← Semua tampilan / desain
├── js/
│   └── main.js         ← Semua logika & animasi
├── images/
│   ├── cover.jpg       ← Cover lagu (kotak 1:1)
│   ├── foto1.jpg       ← Foto kenangan 1
│   ├── foto2.jpg       ← Foto kenangan 2
│   ├── ...             ← dst sampai sebanyak yang kamu mau
│   └── foto10.jpg
└── music/
    └── music.mp3       ← File lagu MP3


CARA KUSTOMISASI
────────────────
Semua pengaturan ada di bagian CONFIG di js/main.js

  const CONFIG = {
    nama: '[Nama Dia]',       ← Ganti dengan nama dia

    musik: {
      file:   'music/music.mp3',
      judul:  'About You',
      artis:  'The 1975',
      label:  'TWS • 2024',
      cover:  'images/cover.jpg',
    },

    fotos: [
      { file: 'images/foto1.jpg', caption: 'Tulis keterangan foto 1 di sini.' },
      { file: 'images/foto2.jpg', caption: 'Tulis keterangan foto 2 di sini.' },
      // Tambah atau kurangi baris sesuai jumlah foto
    ],

    countdown: new Date('2026-01-01T00:00:00'),  ← Tanggal hari spesial
  };


CARA TAMBAH / KURANGI FOTO
───────────────────────────
1. Masukkan file foto ke folder images/
2. Buka js/main.js
3. Di bagian CONFIG.fotos, tambah atau hapus baris:
   { file: 'images/namafoto.jpg', caption: 'Keterangan foto.' },
   → Tidak perlu ubah apapun di HTML, foto otomatis muncul!


CARA GANTI LAGU
───────────────
1. Masukkan file .mp3 ke folder music/
2. Ganti nilai di CONFIG.musik sesuai lagu baru


CARA BUKA
─────────
Cukup double-click file index.html di browser.
Atau gunakan Live Server di VS Code supaya audio bisa diputar.


===============================================
  Made with ❤️
===============================================
