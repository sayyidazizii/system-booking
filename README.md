# Sistem Booking Lapangan Olahraga (Padel, Futsal & Mini Soccer)

Rancangan alur sistem, mockup UI, dan prototipe webview interaktif dengan konsep **3 Platform**:
1. **APK Customer (Mobile)** — Pencarian venue multi-olahraga, cek jadwal *real-time*, kunci slot 15 menit, pembayaran otomatis (QRIS / Virtual Account / E-Wallet), Tiket QR, serta pengajuan pembatalan & pelacakan refund.
2. **APK Merchant / Mitra (Mobile — Konsep Shopee Seller)** — Manajemen multi-lokasi cabang & multi-olahraga dalam 1 akun, blokir jadwal *Walk-In* kasir, Scan QR Check-in tamu, harga dinamis jam sibuk, persetujuan refund, dan pencairan saldo gabungan.
3. **Web Support & Superadmin (Desktop Web)** — Monitoring transaksi & *webhook* Payment Gateway, verifikasi mitra baru (KYC), pengaturan komisi per jenis olahraga, dan meja mediasi sengketa (*dispute*).

## Live Demo (GitHub Pages)
- **Prototipe Interaktif:** [Buka Mockup Webview](https://sayyidazizii.github.io/system-booking/) (atau langsung ke [mockup-webview/index.html](./mockup-webview/index.html))

## Dokumentasi
- **Dokumen Rancangan & Mockup (Word):** [Gambaran-Sistem-Booking-Lapangan.docx](./Gambaran-Sistem-Booking-Lapangan.docx)

## Struktur Repository
```text
system-booking/
├── index.html                              # Entry point GitHub Pages (redirect ke mockup-webview/)
├── .nojekyll                                # Memastikan aset statis disajikan langsung oleh GitHub Pages
├── README.md                               # Ringkasan proyek & tautan dokumen
├── Gambaran-Sistem-Booking-Lapangan.docx   # Dokumen Word lengkap (alur sistem, 3 platform & mockup UI)
└── mockup-webview/                         # Prototipe interaktif HTML + CSS + JS
    ├── index.html
    ├── css/style.css
    ├── js/data.js
    ├── js/app.js
    └── assets/
```

## Cara Mengaktifkan GitHub Pages
1. Buka repository di GitHub: **Settings** $\rightarrow$ **Pages**.
2. Pada bagian **Build and deployment** $\rightarrow$ **Source**, pilih **Deploy from a branch**.
3. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
4. Akses live demo di `https://sayyidazizii.github.io/system-booking/`.
