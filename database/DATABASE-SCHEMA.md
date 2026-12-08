# Breakdown Struktur & Schema Database — JagaSport (`system-booking`)

Dokumen ini merinci arsitektur database relasional **MySQL 8.0+ (InnoDB, `utf8mb4_unicode_ci`)** yang menopang seluruh fitur pada 3 platform:
1. **APK Customer** ([customer.html](../customer.html)) — Auth, Beranda, pencarian jam main, Maps, Play Pins, Promo Slider, kunci slot 15 menit, pembayaran, E-Ticket QR, serta Refund.
2. **APK Mitra / Merchant** ([mitra.html](../mitra.html)) — Multi-lokasi cabang, multi-olahraga, blokir Walk-In kasir, scan QR check-in, harga jam sibuk, persetujuan refund, dan pencairan saldo gabungan.
3. **Web Support & Superadmin** ([admin.html](../admin.html)) — Monitor transaksi & webhook Payment Gateway, verifikasi KYC mitra, komisi per olahraga, serta mediasi sengketa.

> **File SQL siap eksekusi:** [schema.sql](./schema.sql) *(26 tabel + 3 SQL Views + seed data dasar olahraga)*.

---

## 1. Visualisasi View Struktur Database (ER Diagram)

```mermaid
erDiagram
    users ||--o{ user_oauth_accounts : "memiliki"
    users ||--o{ user_bank_accounts : "rekening"
    users ||--o{ notifications : "menerima"
    users ||--o{ play_pins : "simpan favorit"
    users ||--o{ merchants : "pemilik"
    users ||--o{ bookings : "memesan"
    users ||--o{ user_promo_claims : "klaim voucher"

    merchants ||--o{ venues : "kelola cabang"
    venues ||--o{ venue_facilities : "fasilitas"
    venues ||--o{ play_pins : "dipin"
    venues ||--o{ courts : "memiliki lapangan"
    venues ||--o{ emergency_closures : "tutup darurat"
    venues ||--o{ venue_reviews : "ulasan"

    sports ||--o{ courts : "kategori"
    sports ||--o{ promos : "promo khusus"

    courts ||--o{ court_pricing_rules : "harga dinamis"
    courts ||--o{ court_slot_locks : "kunci anti-bentrok"
    courts ||--o{ bookings : "dipesan"

    promos ||--o{ user_promo_claims : "diklaim"
    promos ||--o{ bookings : "potongan"

    bookings ||--|{ booking_slots : "detail jam"
    bookings ||--o{ court_slot_locks : "mengunci slot"
    bookings ||--|| tickets : "menerbitkan QR"
    bookings ||--o{ payments : "pembayaran"
    bookings ||--o{ refund_requests : "ajukan batal"
    bookings ||--o| venue_reviews : "dinilai"

    payments ||--o{ payment_webhook_logs : "audit log"

    refund_requests ||--o| disputes : "dieskalasi"

    wallets ||--o{ wallet_transactions : "ledger mutasi"
    wallets ||--o{ merchant_payouts : "pencairan"
    merchants ||--o{ merchant_payouts : "tarik dana"
```

---

## 2. Alur Data Lintas 3 Platform

```mermaid
flowchart LR
    C["APK Customer\n(customer.html)"] -->|1. Kunci Slot 15m| L[("court_slot_locks\nUNIQUE court+date+time")]
    C -->|2. Bayar QRIS/VA/Saldo| P[("payments &\nwebhook_logs")]
    P -->|3. Dana Masuk Escrow| W[("wallets &\nwallet_transactions")]
    C -->|4. Terbit QR| T[("tickets")]
    M["APK Mitra\n(mitra.html)"] -->|Blokir Walk-In| L
    M -->|Scan QR Check-in| T
    M -->|Tarik Saldo Siap Cair| PO[("merchant_payouts")]
    C -->|Ajukan Batal H-X| R[("refund_requests")]
    M -->|Setujui / Tolak| R
    R -->|Sengketa| D[("disputes")]
    A["Web Superadmin\n(admin.html)"] -->|Mediasi Sengketa| D
    A -->|Verifikasi KYC| MK[("merchants")]
    A -->|Atur Komisi| S[("sports")]
```

---

## 3. Breakdown Struktur Modul & Tabel (26 Tabel + 3 Views)

### Modul A — Users, Auth & Customer Engagement
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `users` | Akun Customer, Staff/Pemilik Mitra, Support, Superadmin | `email` unik, `role` ENUM, `password_hash` nullable untuk login sosial |
| `user_oauth_accounts` | Login Google & Facebook (`customer.html`) | `UNIQUE(provider, provider_user_id)` → `users.id` |
| `user_bank_accounts` | Rekening refund Customer & pencairan dana Mitra | `bank_code`, `account_number`, `account_holder`, `is_primary` |
| `notifications` | Lonceng notifikasi in-app (tiket, promo, refund) | `user_id`, `category`, `is_read`, `reference_type/id` |

### Modul B — Master Olahraga, Mitra, Multi-Venue, Maps & Play Pins
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `sports` | Master `PADEL`, `FUTSAL`, `MINI_SOCCER` + tarif komisi | `commission_percent` diatur di `admin.html` (default 6% / 5% / 5%) |
| `merchants` | Data usaha Mitra & status verifikasi KYC | `kyc_status` (`PENDING`, `VERIFIED`, `REJECTED`), diverifikasi oleh `admin.html` |
| `venues` | Cabang lokasi lapangan (1 Mitra bisa punya banyak cabang) | Menyimpan `latitude`, `longitude` untuk view **Maps**, `is_open` untuk Tutup Darurat |
| `venue_facilities` | Daftar fasilitas per venue (`Kaca Panoramic`, `AC Indoor`, dll.) | FK `venue_id` |
| `play_pins` | Lapangan favorit yang disimpan Customer (**Play Pins**) | `UNIQUE(user_id, venue_id)` |
| `courts` | Unit lapangan spesifik per olahraga di dalam 1 venue | `base_price` tarif dasar per jam + FK `venue_id`, `sport_id` |
| `court_pricing_rules` | Pengaturan tarif dinamis (*Pagi Off-Peak*, *Jam Sibuk*, *Weekend*) | `multiplier` × `courts.base_price` |

### Modul C — Promo Pilihan & Voucher
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `promos` | Master banner slider `#PromoPilihan` (`WELCOME50`, dll.) | `discount_amount`, `quota`, `valid_from/until`, `theme` |
| `user_promo_claims` | Catatan klaim voucher oleh Customer | `UNIQUE(user_id, promo_id)`, status `CLAIMED` → `USED` saat checkout |

### Modul D — Booking, Anti-Double-Booking & E-Ticket QR
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `bookings` | Header transaksi sewa lapangan | Menyimpan snapshot komisi (`commission_rate_snapshot`), diskon promo, dan batas hold `expires_at` |
| `booking_slots` | Rincian jam main per transaksi (bisa multi-jam, mis. 2 jam) | FK `booking_id` |
| `court_slot_locks` | **Kunci Anti-Double-Booking** antara Online & Kasir Walk-In | `UNIQUE(court_id, slot_date, start_time)` menjamin 1 slot mustahil terpesan ganda |
| `tickets` | Tiket QR resmi yang diterbitkan setelah bayar lunas | `qr_token` unik, dipindai di `mitra.html` (*Scan Check-in*) |
| `venue_reviews` | Rating & ulasan Customer setelah selesai bermain | `UNIQUE(booking_id)` |

### Modul E — Pembayaran & Audit Webhook
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `payments` | Tagihan pembayaran (`QRIS`, `VA_BCA`, `EWALLET`, `WALLET`) | `gateway_ref`, `va_number`, `qr_payload`, `status` |
| `payment_webhook_logs` | Log mentah JSON callback Payment Gateway | Dipantau di **Monitor Transaksi & PG** (`admin.html`) |

### Modul F — Wallet, Escrow & Pencairan Mitra
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `wallets` | Dompet terpusat Customer (`available_balance`) & Mitra (`available` + `escrow_balance`) | `UNIQUE(owner_type, owner_id)` — 1 dompet gabungan untuk semua cabang Mitra |
| `wallet_transactions` | Buku besar mutasi saldo (*immutable ledger*) | Mencatat `ESCROW_IN`, `ESCROW_RELEASE`, `REFUND_IN`, `COMMISSION_FEE`, `PAYOUT_OUT` |
| `merchant_payouts` | Riwayat penarikan saldo dari `mitra.html` ke rekening bank | FK `merchant_id`, `wallet_id`, `bank_account_id` |

### Modul G — Pembatalan, Refund, Mediasi Sengketa & Tutup Darurat
| Tabel | Fungsi Utama | Relasi & Keterangan |
|---|---|---|
| `refund_requests` | Pengajuan pembatalan Customer (otomatis >24j 100%, tinjauan 12–24j 50%) | Terhubung ke `mitra.html` (*Persetujuan Refund*) |
| `disputes` | Meja mediasi sengketa antara Customer & Mitra (`admin.html`) | Menyimpan `customer_note`, `merchant_note`, dan putusan Superadmin |
| `emergency_closures` | Log penutupan darurat (hujan badai / mati lampu) dari `mitra.html` | Menutup `venues.is_open = 0` & memicu auto-refund 100% |

### Database Views (Siap Pakai untuk Query Cepat)
| View | Kegunaan |
|---|---|
| `v_venue_search_summary` | Ringkasan venue terverifikasi (`VERIFIED`), total lapangan, harga minimum, koordinat Maps, dan daftar olahraga |
| `v_merchant_wallet_summary` | Ringkasan saldo siap tarik vs escrow gabungan seluruh cabang milik setiap Mitra |
| `v_admin_transaction_monitor` | Join transaksi, metode bayar, komisi platform, dan pendapatan bersih Mitra untuk dashboard Superadmin |

---

## 4. Aturan Teknis Penting

1. **Mekanisme Anti-Double-Booking (`court_slot_locks`):**
   - Saat Customer memilih jam dan menekan **Kunci Slot**, backend melakukan `INSERT INTO court_slot_locks` dengan `lock_status = 'HOLD_PAYMENT'` dan `hold_expires_at = NOW() + INTERVAL 15 MINUTE`.
   - Karena ada `UNIQUE KEY uq_court_slot (court_id, slot_date, start_time)`, dua permintaan bersamaan (baik sesama Customer maupun Kasir Walk-In di `mitra.html`) **tidak mungkin** mengunci slot yang sama—permintaan kedua langsung ditolak database.
   - Jika 15 menit habis atau refund disetujui, baris pada `court_slot_locks` dihapus agar slot langsung terbuka lagi.
2. **Pengamanan Dana (Escrow) & Snapshot Komisi:**
   - Saat pembayaran lunas, dana masuk ke `wallets.escrow_balance` milik Mitra (bukan langsung ke `available_balance`). Setelah jadwal main selesai/check-in aman, barulah dana dilepas ke `available_balance` setelah dipotong `commission_amount` sesuai `commission_rate_snapshot` pada saat transaksi dibuat.

---

## 5. Full SQL Schema (`schema.sql`)

```sql
-- ============================================================================
-- JagaSport (system-booking) — Database Schema (MySQL 8.0+ / InnoDB)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `jagasport_booking`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `jagasport_booking`;

-- 1. USERS, AUTH & CUSTOMER ENGAGEMENT
CREATE TABLE `users` (
  `id`            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name`          VARCHAR(120)    NOT NULL,
  `email`         VARCHAR(160)    NOT NULL,
  `phone`         VARCHAR(25)     NULL,
  `password_hash` VARCHAR(255)    NULL,
  `avatar_url`    VARCHAR(500)    NULL,
  `role`          ENUM('CUSTOMER', 'MERCHANT_OWNER', 'MERCHANT_STAFF', 'SUPPORT', 'SUPERADMIN') NOT NULL DEFAULT 'CUSTOMER',
  `status`        ENUM('ACTIVE', 'SUSPENDED', 'DELETED') NOT NULL DEFAULT 'ACTIVE',
  `created_at`    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_role_status` (`role`, `status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `user_oauth_accounts` (
  `id`               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`          BIGINT UNSIGNED NOT NULL,
  `provider`         ENUM('GOOGLE', 'FACEBOOK') NOT NULL,
  `provider_user_id` VARCHAR(191)    NOT NULL,
  `created_at`       TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_oauth_provider_uid` (`provider`, `provider_user_id`),
  KEY `idx_oauth_user` (`user_id`),
  CONSTRAINT `fk_oauth_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `user_bank_accounts` (
  `id`             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`        BIGINT UNSIGNED NOT NULL,
  `bank_code`      VARCHAR(20)     NOT NULL,
  `account_number` VARCHAR(40)     NOT NULL,
  `account_holder` VARCHAR(120)    NOT NULL,
  `is_primary`     TINYINT(1)      NOT NULL DEFAULT 1,
  `created_at`     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_bank_user` (`user_id`),
  CONSTRAINT `fk_bank_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `notifications` (
  `id`             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`        BIGINT UNSIGNED NOT NULL,
  `title`          VARCHAR(140)    NOT NULL,
  `body`           VARCHAR(500)    NOT NULL,
  `category`       ENUM('BOOKING', 'PROMO', 'REFUND', 'MERCHANT', 'SYSTEM') NOT NULL DEFAULT 'SYSTEM',
  `reference_type` VARCHAR(40)     NULL,
  `reference_id`   BIGINT UNSIGNED NULL,
  `is_read`        TINYINT(1)      NOT NULL DEFAULT 0,
  `created_at`     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_notif_user_read` (`user_id`, `is_read`, `created_at`),
  CONSTRAINT `fk_notif_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. MASTER SPORTS, MERCHANTS, MULTI-VENUE & COURTS
CREATE TABLE `sports` (
  `id`                 TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code`               VARCHAR(30)      NOT NULL,
  `label`              VARCHAR(60)      NOT NULL,
  `icon_url`           VARCHAR(255)     NULL,
  `commission_percent` DECIMAL(5,2)     NOT NULL DEFAULT 5.00,
  `is_active`          TINYINT(1)       NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_sports_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `merchants` (
  `id`            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `owner_user_id` BIGINT UNSIGNED NOT NULL,
  `business_name` VARCHAR(160)    NOT NULL,
  `legal_entity`  VARCHAR(160)    NULL,
  `kyc_status`    ENUM('PENDING', 'VERIFIED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
  `kyc_note`      VARCHAR(500)    NULL,
  `verified_by`   BIGINT UNSIGNED NULL,
  `verified_at`   TIMESTAMP       NULL,
  `created_at`    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_merchants_owner` (`owner_user_id`),
  KEY `idx_merchants_kyc` (`kyc_status`),
  CONSTRAINT `fk_merchants_owner`    FOREIGN KEY (`owner_user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_merchants_verifier` FOREIGN KEY (`verified_by`)   REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `venues` (
  `id`            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `merchant_id`   BIGINT UNSIGNED NOT NULL,
  `name`          VARCHAR(150)    NOT NULL,
  `city`          VARCHAR(80)     NOT NULL,
  `address`       VARCHAR(255)    NOT NULL,
  `short_address` VARCHAR(120)    NULL,
  `latitude`      DECIMAL(10,7)   NULL,
  `longitude`     DECIMAL(10,7)   NULL,
  `cover_image`   VARCHAR(500)    NULL,
  `rating_avg`    DECIMAL(3,2)    NOT NULL DEFAULT 5.00,
  `review_count`  INT UNSIGNED    NOT NULL DEFAULT 0,
  `is_open`       TINYINT(1)      NOT NULL DEFAULT 1,
  `created_at`    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`    TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_venues_merchant` (`merchant_id`),
  KEY `idx_venues_city_open` (`city`, `is_open`),
  KEY `idx_venues_geo` (`latitude`, `longitude`),
  CONSTRAINT `fk_venues_merchant` FOREIGN KEY (`merchant_id`) REFERENCES `merchants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `venue_facilities` (
  `id`       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `venue_id` BIGINT UNSIGNED NOT NULL,
  `name`     VARCHAR(80)     NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_fac_venue` (`venue_id`),
  CONSTRAINT `fk_fac_venue` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `play_pins` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id`    BIGINT UNSIGNED NOT NULL,
  `venue_id`   BIGINT UNSIGNED NOT NULL,
  `created_at` TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_play_pins_user_venue` (`user_id`, `venue_id`),
  KEY `idx_play_pins_venue` (`venue_id`),
  CONSTRAINT `fk_pins_user`  FOREIGN KEY (`user_id`)  REFERENCES `users` (`id`)  ON DELETE CASCADE,
  CONSTRAINT `fk_pins_venue` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `courts` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `venue_id`   BIGINT UNSIGNED NOT NULL,
  `sport_id`   TINYINT UNSIGNED NOT NULL,
  `name`       VARCHAR(120)    NOT NULL,
  `surface`    VARCHAR(80)     NULL,
  `base_price` INT UNSIGNED    NOT NULL,
  `is_active`  TINYINT(1)      NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_courts_venue_sport` (`venue_id`, `sport_id`, `is_active`),
  CONSTRAINT `fk_courts_venue` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_courts_sport` FOREIGN KEY (`sport_id`) REFERENCES `sports` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `court_pricing_rules` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `court_id`   BIGINT UNSIGNED NOT NULL,
  `tier_name`  VARCHAR(60)     NOT NULL,
  `day_type`   ENUM('ALL', 'WEEKDAY', 'WEEKEND') NOT NULL DEFAULT 'ALL',
  `start_time` TIME            NOT NULL,
  `end_time`   TIME            NOT NULL,
  `multiplier` DECIMAL(4,2)    NOT NULL DEFAULT 1.00,
  `is_active`  TINYINT(1)      NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `idx_pricing_court` (`court_id`, `is_active`),
  CONSTRAINT `fk_pricing_court` FOREIGN KEY (`court_id`) REFERENCES `courts` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. PROMO PILIHAN & VOUCHERS
CREATE TABLE `promos` (
  `id`              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `code`            VARCHAR(40)     NOT NULL,
  `badge_text`      VARCHAR(40)     NOT NULL,
  `title`           VARCHAR(120)    NOT NULL,
  `highlight_text`  VARCHAR(80)     NOT NULL,
  `tag_text`        VARCHAR(40)     NOT NULL,
  `subtitle`        VARCHAR(160)    NULL,
  `discount_amount` INT UNSIGNED    NOT NULL,
  `min_transaction` INT UNSIGNED    NOT NULL DEFAULT 0,
  `sport_id`        TINYINT UNSIGNED NULL,
  `theme`           ENUM('green', 'dark', 'emerald') NOT NULL DEFAULT 'green',
  `quota`           INT UNSIGNED    NOT NULL DEFAULT 1000,
  `valid_from`      DATETIME        NOT NULL,
  `valid_until`     DATETIME        NOT NULL,
  `is_active`       TINYINT(1)      NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_promos_code` (`code`),
  KEY `idx_promos_active` (`is_active`, `valid_from`, `valid_until`),
  CONSTRAINT `fk_promos_sport` FOREIGN KEY (`sport_id`) REFERENCES `sports` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. BOOKINGS, ANTI-DOUBLE-BOOKING SLOT LOCKS & E-TICKETS
CREATE TABLE `bookings` (
  `id`                       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `invoice_code`             VARCHAR(40)     NOT NULL,
  `user_id`                  BIGINT UNSIGNED NOT NULL,
  `venue_id`                 BIGINT UNSIGNED NOT NULL,
  `court_id`                 BIGINT UNSIGNED NOT NULL,
  `booking_date`             DATE            NOT NULL,
  `subtotal_amount`          INT UNSIGNED    NOT NULL,
  `convenience_fee`          INT UNSIGNED    NOT NULL DEFAULT 4000,
  `promo_id`                 BIGINT UNSIGNED NULL,
  `discount_amount`          INT UNSIGNED    NOT NULL DEFAULT 0,
  `total_amount`             INT UNSIGNED    NOT NULL,
  `commission_rate_snapshot` DECIMAL(5,2)    NOT NULL,
  `commission_amount`        INT UNSIGNED    NOT NULL,
  `merchant_net_amount`      INT UNSIGNED    NOT NULL,
  `status`                   ENUM('PENDING_PAYMENT', 'CONFIRMED', 'CHECKED_IN', 'COMPLETED', 'EXPIRED', 'CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT',
  `expires_at`               DATETIME        NULL,
  `created_at`               TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`               TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_bookings_invoice` (`invoice_code`),
  KEY `idx_bookings_user` (`user_id`, `status`, `created_at`),
  KEY `idx_bookings_venue_date` (`venue_id`, `booking_date`),
  CONSTRAINT `fk_bookings_user`  FOREIGN KEY (`user_id`)  REFERENCES `users` (`id`),
  CONSTRAINT `fk_bookings_venue` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`),
  CONSTRAINT `fk_bookings_court` FOREIGN KEY (`court_id`) REFERENCES `courts` (`id`),
  CONSTRAINT `fk_bookings_promo` FOREIGN KEY (`promo_id`) REFERENCES `promos` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `user_promo_claims` (
  `id`              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `promo_id`        BIGINT UNSIGNED NOT NULL,
  `user_id`         BIGINT UNSIGNED NOT NULL,
  `status`          ENUM('CLAIMED', 'USED', 'EXPIRED') NOT NULL DEFAULT 'CLAIMED',
  `used_booking_id` BIGINT UNSIGNED NULL,
  `claimed_at`      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_claim_user_promo` (`user_id`, `promo_id`),
  CONSTRAINT `fk_claim_promo`   FOREIGN KEY (`promo_id`)        REFERENCES `promos` (`id`)   ON DELETE CASCADE,
  CONSTRAINT `fk_claim_user`    FOREIGN KEY (`user_id`)         REFERENCES `users` (`id`)    ON DELETE CASCADE,
  CONSTRAINT `fk_claim_booking` FOREIGN KEY (`used_booking_id`) REFERENCES `bookings` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `booking_slots` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `booking_id` BIGINT UNSIGNED NOT NULL,
  `slot_date`  DATE            NOT NULL,
  `start_time` TIME            NOT NULL,
  `end_time`   TIME            NOT NULL,
  `unit_price` INT UNSIGNED    NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_bslots_booking` (`booking_id`),
  CONSTRAINT `fk_bslots_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `court_slot_locks` (
  `id`                   BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `court_id`             BIGINT UNSIGNED NOT NULL,
  `slot_date`            DATE            NOT NULL,
  `start_time`           TIME            NOT NULL,
  `end_time`             TIME            NOT NULL,
  `lock_status`          ENUM('HOLD_PAYMENT', 'BOOKED_ONLINE', 'BLOCKED_WALKIN', 'EMERGENCY_CLOSED') NOT NULL,
  `booking_id`           BIGINT UNSIGNED NULL,
  `walkin_customer_name` VARCHAR(120)    NULL,
  `locked_by_user_id`    BIGINT UNSIGNED NULL,
  `hold_expires_at`      DATETIME        NULL,
  `created_at`           TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_court_slot` (`court_id`, `slot_date`, `start_time`),
  KEY `idx_lock_expiry` (`lock_status`, `hold_expires_at`),
  CONSTRAINT `fk_lock_court`   FOREIGN KEY (`court_id`)          REFERENCES `courts` (`id`)   ON DELETE CASCADE,
  CONSTRAINT `fk_lock_booking` FOREIGN KEY (`booking_id`)        REFERENCES `bookings` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_lock_user`    FOREIGN KEY (`locked_by_user_id`) REFERENCES `users` (`id`)    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `tickets` (
  `id`             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `booking_id`     BIGINT UNSIGNED NOT NULL,
  `qr_token`       VARCHAR(120)    NOT NULL,
  `checkin_status` ENUM('UNUSED', 'CHECKED_IN', 'VOID') NOT NULL DEFAULT 'UNUSED',
  `checked_in_at`  TIMESTAMP       NULL,
  `checked_in_by`  BIGINT UNSIGNED NULL,
  `created_at`     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tickets_booking` (`booking_id`),
  UNIQUE KEY `uq_tickets_qr`      (`qr_token`),
  CONSTRAINT `fk_tickets_booking` FOREIGN KEY (`booking_id`)    REFERENCES `bookings` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tickets_staff`   FOREIGN KEY (`checked_in_by`) REFERENCES `users` (`id`)    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `venue_reviews` (
  `id`         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `venue_id`   BIGINT UNSIGNED NOT NULL,
  `user_id`    BIGINT UNSIGNED NOT NULL,
  `booking_id` BIGINT UNSIGNED NOT NULL,
  `rating`     TINYINT UNSIGNED NOT NULL,
  `comment`    TEXT            NULL,
  `created_at` TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_review_booking` (`booking_id`),
  KEY `idx_review_venue` (`venue_id`),
  CONSTRAINT `fk_rev_venue`   FOREIGN KEY (`venue_id`)   REFERENCES `venues` (`id`)   ON DELETE CASCADE,
  CONSTRAINT `fk_rev_user`    FOREIGN KEY (`user_id`)    REFERENCES `users` (`id`),
  CONSTRAINT `fk_rev_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. PAYMENTS & WEBHOOK LOGS
CREATE TABLE `payments` (
  `id`             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `booking_id`     BIGINT UNSIGNED NOT NULL,
  `payment_method` ENUM('QRIS', 'VA_BCA', 'VA_MANDIRI', 'EWALLET', 'WALLET') NOT NULL,
  `gateway_ref`    VARCHAR(100)    NULL,
  `va_number`      VARCHAR(40)     NULL,
  `qr_payload`     TEXT            NULL,
  `amount`         INT UNSIGNED    NOT NULL,
  `status`         ENUM('PENDING', 'PAID', 'EXPIRED', 'FAILED') NOT NULL DEFAULT 'PENDING',
  `expired_at`     DATETIME        NULL,
  `paid_at`        DATETIME        NULL,
  `created_at`     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_pay_booking` (`booking_id`),
  KEY `idx_pay_gateway_ref` (`gateway_ref`),
  CONSTRAINT `fk_pay_booking` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `payment_webhook_logs` (
  `id`           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `payment_id`   BIGINT UNSIGNED NULL,
  `event_type`   VARCHAR(60)     NOT NULL,
  `payload_json` JSON            NOT NULL,
  `http_status`  SMALLINT        NOT NULL DEFAULT 200,
  `received_at`  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_webhook_payment` (`payment_id`, `received_at`),
  CONSTRAINT `fk_wh_payment` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. WALLETS, ESCROW LEDGER & MERCHANT PAYOUTS
CREATE TABLE `wallets` (
  `id`                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `owner_type`        ENUM('USER', 'MERCHANT') NOT NULL,
  `owner_id`          BIGINT UNSIGNED NOT NULL,
  `available_balance` BIGINT          NOT NULL DEFAULT 0,
  `escrow_balance`    BIGINT          NOT NULL DEFAULT 0,
  `updated_at`        TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_wallet_owner` (`owner_type`, `owner_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `wallet_transactions` (
  `id`             BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `wallet_id`      BIGINT UNSIGNED NOT NULL,
  `entry_type`     ENUM('ESCROW_IN', 'ESCROW_RELEASE', 'REFUND_IN', 'BOOKING_PAY', 'COMMISSION_FEE', 'PAYOUT_OUT') NOT NULL,
  `amount`         BIGINT          NOT NULL,
  `balance_after`  BIGINT          NOT NULL,
  `reference_type` VARCHAR(40)     NOT NULL,
  `reference_id`   BIGINT UNSIGNED NOT NULL,
  `description`    VARCHAR(255)    NULL,
  `created_at`     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_wtx_wallet` (`wallet_id`, `created_at`),
  CONSTRAINT `fk_wtx_wallet` FOREIGN KEY (`wallet_id`) REFERENCES `wallets` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `merchant_payouts` (
  `id`               BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `merchant_id`      BIGINT UNSIGNED NOT NULL,
  `wallet_id`        BIGINT UNSIGNED NOT NULL,
  `bank_account_id`  BIGINT UNSIGNED NOT NULL,
  `amount`           BIGINT UNSIGNED NOT NULL,
  `status`           ENUM('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED') NOT NULL DEFAULT 'PENDING',
  `disbursement_ref` VARCHAR(80)     NULL,
  `requested_at`     TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `processed_at`     TIMESTAMP       NULL,
  PRIMARY KEY (`id`),
  KEY `idx_payout_merchant` (`merchant_id`, `status`),
  CONSTRAINT `fk_payout_merchant` FOREIGN KEY (`merchant_id`)     REFERENCES `merchants` (`id`),
  CONSTRAINT `fk_payout_wallet`   FOREIGN KEY (`wallet_id`)       REFERENCES `wallets` (`id`),
  CONSTRAINT `fk_payout_bank`     FOREIGN KEY (`bank_account_id`) REFERENCES `user_bank_accounts` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. REFUNDS, DISPUTE MEDIATION & EMERGENCY CLOSURES
CREATE TABLE `refund_requests` (
  `id`                 BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `refund_code`        VARCHAR(40)     NOT NULL,
  `booking_id`         BIGINT UNSIGNED NOT NULL,
  `user_id`            BIGINT UNSIGNED NOT NULL,
  `hours_before_match` INT             NOT NULL,
  `refund_percent`     TINYINT UNSIGNED NOT NULL,
  `gross_amount`       INT UNSIGNED    NOT NULL,
  `admin_fee`          INT UNSIGNED    NOT NULL DEFAULT 0,
  `net_refund_amount`  INT UNSIGNED    NOT NULL,
  `destination`        ENUM('IN_APP_WALLET', 'BANK_TRANSFER') NOT NULL DEFAULT 'IN_APP_WALLET',
  `reason`             TEXT            NOT NULL,
  `status`             ENUM('AUTO_APPROVED', 'UNDER_REVIEW', 'MERCHANT_APPROVED', 'MERCHANT_REJECTED', 'DISPUTED', 'COMPLETED') NOT NULL DEFAULT 'UNDER_REVIEW',
  `reviewed_by`        BIGINT UNSIGNED NULL,
  `disbursement_ref`   VARCHAR(80)     NULL,
  `created_at`         TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `resolved_at`        TIMESTAMP       NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_refund_code` (`refund_code`),
  KEY `idx_refund_status` (`status`, `created_at`),
  CONSTRAINT `fk_ref_booking`  FOREIGN KEY (`booking_id`)  REFERENCES `bookings` (`id`),
  CONSTRAINT `fk_ref_user`     FOREIGN KEY (`user_id`)     REFERENCES `users` (`id`),
  CONSTRAINT `fk_ref_reviewer` FOREIGN KEY (`reviewed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `disputes` (
  `id`                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `dispute_code`      VARCHAR(40)     NOT NULL,
  `refund_request_id` BIGINT UNSIGNED NOT NULL,
  `booking_id`        BIGINT UNSIGNED NOT NULL,
  `customer_note`     TEXT            NOT NULL,
  `merchant_note`     TEXT            NULL,
  `status`            ENUM('OPEN', 'RESOLVED_CUSTOMER_REFUND', 'RESOLVED_MERCHANT') NOT NULL DEFAULT 'OPEN',
  `resolved_by`       BIGINT UNSIGNED NULL,
  `resolution_note`   TEXT            NULL,
  `created_at`        TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `resolved_at`       TIMESTAMP       NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_dispute_code` (`dispute_code`),
  KEY `idx_dispute_status` (`status`),
  CONSTRAINT `fk_disp_refund`   FOREIGN KEY (`refund_request_id`) REFERENCES `refund_requests` (`id`),
  CONSTRAINT `fk_disp_booking`  FOREIGN KEY (`booking_id`)        REFERENCES `bookings` (`id`),
  CONSTRAINT `fk_disp_resolver` FOREIGN KEY (`resolved_by`)       REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `emergency_closures` (
  `id`                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `venue_id`            BIGINT UNSIGNED NOT NULL,
  `closed_by_user_id`   BIGINT UNSIGNED NOT NULL,
  `reason`              VARCHAR(255)    NOT NULL,
  `affected_from`       DATETIME        NOT NULL,
  `affected_to`         DATETIME        NOT NULL,
  `auto_refunded_count` INT UNSIGNED    NOT NULL DEFAULT 0,
  `created_at`          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_emg_venue` (`venue_id`, `created_at`),
  CONSTRAINT `fk_emg_venue` FOREIGN KEY (`venue_id`)          REFERENCES `venues` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_emg_user`  FOREIGN KEY (`closed_by_user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. DATABASE VIEWS
CREATE OR REPLACE VIEW `v_venue_search_summary` AS
SELECT
  v.id AS venue_id,
  v.merchant_id,
  v.name AS venue_name,
  v.city,
  v.short_address,
  v.latitude,
  v.longitude,
  v.rating_avg,
  v.review_count,
  v.is_open,
  COUNT(c.id) AS total_courts,
  MIN(c.base_price) AS min_base_price,
  GROUP_CONCAT(DISTINCT s.code ORDER BY s.id SEPARATOR ',') AS sport_codes
FROM venues v
JOIN merchants m ON m.id = v.merchant_id AND m.kyc_status = 'VERIFIED'
LEFT JOIN courts c ON c.venue_id = v.id AND c.is_active = 1
LEFT JOIN sports s ON s.id = c.sport_id
GROUP BY v.id;

CREATE OR REPLACE VIEW `v_merchant_wallet_summary` AS
SELECT
  m.id AS merchant_id,
  m.business_name,
  m.kyc_status,
  w.available_balance,
  w.escrow_balance,
  (w.available_balance + w.escrow_balance) AS total_balance,
  COUNT(DISTINCT v.id) AS total_venues
FROM merchants m
LEFT JOIN wallets w ON w.owner_type = 'MERCHANT' AND w.owner_id = m.id
LEFT JOIN venues v ON v.merchant_id = m.id
GROUP BY m.id, w.id;

CREATE OR REPLACE VIEW `v_admin_transaction_monitor` AS
SELECT
  b.id AS booking_id,
  b.invoice_code,
  u.name AS customer_name,
  v.name AS venue_name,
  s.code AS sport_code,
  c.name AS court_name,
  b.booking_date,
  b.total_amount,
  b.commission_amount,
  b.merchant_net_amount,
  b.status AS booking_status,
  p.payment_method,
  p.status AS payment_status,
  p.paid_at
FROM bookings b
JOIN users u   ON u.id = b.user_id
JOIN venues v  ON v.id = b.venue_id
JOIN courts c  ON c.id = b.court_id
JOIN sports s  ON s.id = c.sport_id
LEFT JOIN payments p ON p.booking_id = b.id;

-- 9. SEED DATA DASAR
INSERT INTO `sports` (`code`, `label`, `icon_url`, `commission_percent`) VALUES
  ('PADEL',       'Padel',       'assets/icons/padel.svg',      6.00),
  ('FUTSAL',      'Futsal',      'assets/icons/futsal.svg',     5.00),
  ('MINI_SOCCER', 'Mini Soccer', 'assets/icons/minisoccer.svg', 5.00);
```
