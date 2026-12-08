# Sistem Booking Lapangan Olahraga (Padel, Futsal & Mini Soccer)

Rancangan alur sistem, mockup UI, schema database, dan prototipe webview interaktif dengan konsep **3 Platform**:
1. **APK Customer (Mobile)** — Splash & Auth, Beranda, pencarian jam main & Maps interaktif, Play Pins, kunci slot 15 menit, pembayaran otomatis (QRIS / Virtual Account / Saldo), Tiket QR, serta pengajuan pembatalan & pelacakan refund.
2. **APK Merchant / Mitra (Mobile — Konsep Shopee Seller)** — Manajemen multi-lokasi cabang & multi-olahraga dalam 1 akun, blokir jadwal *Walk-In* kasir, Scan QR Check-in tamu, harga dinamis jam sibuk, persetujuan refund, dan pencairan saldo gabungan.
3. **Web Support & Superadmin (Desktop Web)** — Monitoring transaksi & *webhook* Payment Gateway, verifikasi mitra baru (KYC), pengaturan komisi per jenis olahraga, dan meja mediasi sengketa (*dispute*).

## Live Demo
- **Portal 3 Platform:** [index.html](./index.html)
- **1. APK Customer:** [customer.html](./customer.html)
- **2. APK Mitra (Merchant):** [mitra.html](./mitra.html)
- **3. Web Support & Superadmin:** [admin.html](./admin.html)

## Dokumentasi & Database
- **Dokumen Rancangan & Mockup (Word):** [Gambaran-Sistem-Booking-Lapangan.docx](./Gambaran-Sistem-Booking-Lapangan.docx)
- **Breakdown Struktur & Schema Database (ERD + SQL):** [database/DATABASE-SCHEMA.md](./database/DATABASE-SCHEMA.md)
- **File SQL Schema (MySQL 8.0+):** [database/schema.sql](./database/schema.sql)
- **Desain Native FigCraft:** [design/system-booking-customer.figcraft](./design/system-booking-customer.figcraft)

## Struktur Repository
```text
system-booking/
├── index.html                              # Portal launcher 3 platform
├── customer.html                           # Entry point mandiri APK Customer
├── mitra.html                              # Entry point mandiri APK Mitra (Merchant)
├── admin.html                              # Entry point mandiri Web Support & Superadmin
├── .nojekyll                               # Memastikan aset statis disajikan langsung oleh GitHub Pages
├── README.md                               # Ringkasan proyek & tautan dokumen
├── Gambaran-Sistem-Booking-Lapangan.docx   # Dokumen Word lengkap (alur sistem, 3 platform & mockup UI)
├── database/
│   ├── DATABASE-SCHEMA.md                  # Visualisasi ERD, alur data, struktur modul & SQL lengkap
│   └── schema.sql                          # DDL MySQL 8.0+ (26 tabel, 3 views, seed olahraga)
├── design/
│   ├── system-booking-customer.figcraft    # File desain native FigCraft
│   └── customer-prototype.html             # Export prototipe interaktif dari FigCraft
└── mockup-webview/                         # Aset bersama HTML + CSS + JS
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
