# AGENTS.md — Ufuq Almanasik (`ufuqalmanasik.id`)

Panduan operasional dan arsitektur repositori untuk seluruh agen pengkodean (Antigravity, Codex, Claude Code, dan asisten lainnya).

## Gambaran Proyek
Website resmi **Ufuq Almanasik (شركة أفق المناسك للخدمات التجارية)** untuk layanan Haji, Umroh, transportasi darat Makkah–Madinah, hotel, visa, ziarah, pendampingan jemaah, serta portal investasi & kerja sama usaha Indonesia–Arab Saudi.

## Stack, Hosting & Deployment
- **Runtime**: Vanilla HTML/CSS/JS (ES tanpa bundler/build step) + **PHP 8 (PDO)** + **MySQL/MariaDB** (mendukung SQLite untuk pengujian lokal).
- **Hosting**: Hostinger Premium Shared Hosting (`public_html`, Apache dengan `.htaccess`). Tidak ada Node.js/npm build pipeline di server.
- **Deploy**: GitHub Private Repo (`main`) → Hostinger hPanel **Advanced → Git** (Auto-Deploy Webhook ke `public_html`).
- **Keamanan Kritis**:
  - `api/config.php`, `.env`, `.env.*` **DIABAIKAN oleh `.gitignore`** dan hanya ada di server Hostinger. **JANGAN** pernah membuat, menimpa, membocorkan, atau meng-commit `api/config.php` maupun kredensial database/API key (`gemini_api_key`). Gunakan `api/config.example.php` sebagai referensi struktur konfigurasi.
  - `api/.htaccess` memblokir akses publik langsung ke `config.php`, `config.example.php`, `schema.sql`, `cms_seed.json`, dan `install.php`. Pastikan proteksi ini tetap utuh.
  - `.htaccess` di root memaksa HTTPS di produksi, memblokir akses dotfiles kecuali `.well-known/`, memblokir `default.php`, serta mengatur header keamanan dan cache.

## Struktur Repositori & Arsitektur Hybrid Modular

### 1. Halaman Utama & Halaman Mandiri
- `index.html` — Kerangka SPA utama (~47 KB), 7 tab navigasi bawah (`Beranda, Layanan, Paket, Transport, Hitung, Edukasi, Investasi`) + rute hash internal (`#/kelola`, `#/investasi`, `#/investor`, `#/lacak`, dll.).
- `paket.html`, `investasi.html`, `contact.html` — Halaman HTML mandiri (SEO & bookmarkable) yang tersinkronisasi live dengan `/api/index.php` (`action=bootstrap`).
- `portal.html`, `about.html`, `terms.html`, `privacy.html`, `offline.html`, `404.html` — Halaman mandiri pelengkap, halaman portal/legal, serta fallback PWA/error.

### 2. Aset Statis (`assets/`)
- **Stylesheet**:
  - `assets/css/base.css` dan `assets/css/theme.css` — Gaya utama SPA (`index.html`).
  - `assets/pages.css` — Gaya untuk halaman-halaman HTML mandiri (`paket.html`, `investasi.html`, `portal.html`, `about.html`, `contact.html`, `terms.html`, `privacy.html`, `offline.html`, `404.html`).
- **Gambar & Ikon**:
  - `assets/img/` — `apple-touch-icon.png`, `brand-logo.webp`, `hero-visual.webp`.
  - `assets/` — `icon-192.png`, `icon-512.png`, `logo.png`, `og-image.png`, plus `favicon.ico` di root.
- **JavaScript (`assets/js/`) — urutan `defer` di `index.html` WAJIB deterministik**:
  1. `seed-data.js` — Data fallback/awal layanan, paket, hotel, kendaraan, jadwal, FAQ, artikel (`SEED_CONTENT`).
  2. `core-i18n.js` — Kamus i18n statis 3 bahasa (ID / EN / AR) untuk elemen ber-atribut `data-i18n` / `data-i18n-html` / `data-i18n-ph`.
  3. `cms.js` — Engine CMS (`#/kelola`), termasuk 4 tab Investasi (`inv_config`, `inv_horizon`, `inv_deal`, `inv_faq`).
  4. `portal-admin.js` — Router hash, render tampilan publik, autentikasi sesi, RBAC 9 Bidang PIC + SOP, isolasi order, dan koordinasi draf konten antar-PIC.
  5. `invest-auth.js` — Halaman `#/investasi`, `#/investor`, Simulator Proyeksi Indikatif, Clue 5 Pilar Bisnis Arab Saudi, dan Kit Proposal Siap Kirim (khusus `super_admin` & PIC `investment`).
  6. `chat-tools.js` — Chat PIC Al Ufuq, kalkulator estimasi, transport, jadwal, dan bootstrap state dari server.
  7. `auto-i18n.js` — Mesin terjemahan otomatis DOM 3 bahasa (ID / EN / AR) untuk SPA & halaman mandiri (`investasi.html`, `paket.html`, `portal.html`) dengan `MutationObserver`, sanitasi branding otomatis untuk data CMS live, cache `localStorage` (`ufuq_auto_tr_v3`), dan panggilan batch ke `api/ai.php` (`action: "translate_batch"`). Mengekspos `window.ufuqAutoTranslatePage`, `window.ufuqTranslateBatch`, & `window.ufuqSanitizeBrand`.
  8. `webmcp-sw.js` — Registrasi WebMCP read-only tools (`get_published_services`, `get_faq_and_education` via `navigator.modelContext`) serta registrasi Service Worker (`sw.js`).

### 3. Backend API & Database (`api/`)
- `api/index.php` — REST API JSON + sesi cookie HttpOnly (`ufuq_admin_session`), proteksi same-origin, rate limiting, dan RBAC 9 Bidang PIC.
  - Aksi tersedia: `bootstrap`, `setup`, `login`, `logout`, `save_cms`, `save_orders`, `save_drafts`, `create_order`, `track`, `user_create`, `user_update`, `user_delete`, `migrate_local`.
  - 9 Bidang PIC (`UFUQ_DIVISIONS`): `transport`, `hotel`, `visa`, `package`, `tour`, `content`, `finance`, `customer_service`, `investment`.
  - Isolasi order ditegakkan di server lewat `ufuq_enforce_order_division()`.
- `api/ai.php` — Integrasi Gemini API untuk chat PIC Al Ufuq, antrean review draf AI, dan terjemahan batch dengan cache MySQL.
  - Aksi tersedia: `status`, `chat`, `queue_list`, `queue_review`, `translate_batch`.
- `api/schema.sql` — Skema tabel utama: `ufuq_users`, `ufuq_sessions`, `ufuq_state`, `ufuq_agent_drafts`. Tabel `ufuq_tr_cache` dibuat otomatis on-demand oleh `api/ai.php`.
- `api/cms_seed.json` — Seed awal state `cms` saat tabel `ufuq_state` masih kosong.
- `api/install.php` — Installer awal database (diblokir di produksi oleh `api/.htaccess`).

### 4. PWA, SEO & Agent Discovery
- `sw.js` — Service Worker PWA (Network-First untuk HTML, Stale-While-Revalidate untuk aset statis, bypass total `/api/`).
- `manifest.json`, `robots.txt`, `sitemap.xml`, `llms.txt`, `index.md` (disajikan pada root jika header `Accept: text/markdown`), `.well-known/mcp/server-card.json` (MCP Server Card SEP-1649), serta `.github/workflows/i18n-guard.yml` (CI guard otomatis pada push/PR ke `main`).

## Aturan Produk, Branding & Teknis (WAJIB DIPATUHI)
1. **Branding PIC Al Ufuq**:
   - **DILARANG** memunculkan istilah teknis `"AI Agentic"`, `"Multi-Agent"`, atau `"Hermes"` pada tampilan pengguna (UI, teks chat, label tombol, notifikasi, maupun fallback).
   - Gunakan konsisten: **"PIC Al Ufuq"** (ID), **"PIC Al Ufuq"** (EN), dan **"فريق أفق المناسك"** (AR).
2. **Dukungan 3 Bahasa Otomatis (ID / EN / AR)**:
   - Setiap teks UI, tombol, kartu, placeholder, dan konten baru (termasuk dari CMS/database `CMS.siteText`) wajib tampil konsisten dalam 3 bahasa dengan dukungan **RTL penuh** untuk AR.
   - Jangan sisakan teks bahasa Indonesia pada tampilan EN/AR. Tambahkan entri di `core-i18n.js` (atau `BUILTIN` di `auto-i18n.js` bila relevan) agar terjemahan instan tanpa menunggu panggilan API.
   - Gunakan class `.no-auto-i18n` hanya untuk teks/kode yang memang tidak boleh diterjemahkan (mis. kode booking, brand proper noun); halaman `#/kelola` (`data-view="kelola"`) memang sengaja dikecualikan dari `auto-i18n.js`.
3. **Isolasi RBAC 9 Bidang PIC**:
   - Order transportasi (sewa kendaraan/armada/Hiace/GMC/Camry/Staria/Coaster/bus/shuttle/bandara) **tidak boleh** masuk ke bidang `investment` — selalu jaga konsistensi aturan di client (`portal-admin.js`) dan server (`ufuq_enforce_order_division()` di `api/index.php`).
   - Tab/fitur *Proposal Siap Kirim* hanya boleh tampil untuk `super_admin` dan PIC bidang `investment`.
   - Jangan mengekspos endpoint `/api/` atau `/portal.html` ke crawler (`robots.txt`, `sitemap.xml`, `llms.txt`).
4. **Cache Busting (WAJIB Setiap Edit Aset)**:
   - Setiap perubahan pada `assets/css/*` atau `assets/js/*`:
     1. Naikkan parameter query `?v=...` (format `YYYYMMDDx`, mis. `?v=20261225f` → `?v=20261226a`) pada seluruh tag `<link>` dan `<script>` di `index.html`.
     2. Perbarui juga query `?v=...` pada `PRECACHE_URLS` **dan** naikkan `CACHE_NAME` (mis. `ufuq-static-v7` → `ufuq-static-v8`) di `sw.js`.
   - Jika mengubah `assets/pages.css`, naikkan pula `CACHE_NAME` di `sw.js` (dan tambahkan/naikkan query `?v=...` bila diperlukan pada halaman mandiri).
5. **Kompatibilitas Tanpa Build Step**:
   - Jangan menambahkan dependensi `npm`, bundler, TypeScript mentah, atau framework yang memerlukan kompilasi. Semua berkas di repo harus langsung siap dijalankan oleh Apache + PHP 8 dan browser modern.
   - Pertahankan urutan pemuatan `defer` skrip di `index.html` karena beberapa modul bergantung pada global dari skrip sebelumnya (`SEED_CONTENT`, `lang`, `CMS`, dll.).

## Checklist Verifikasi Sebelum Commit / Push
- Periksa `git status` dan `git diff` untuk memastikan `api/config.php`, `.env*`, atau secret tidak ikut ter-track.
- Pastikan tidak ada string terlarang (`AI Agentic`, `Multi-Agent`, `Hermes`) di berkas yang diubah.
- Jika tersedia `php` / `node` di lingkungan lokal, jalankan pemeriksaan sintaks (`php -l api/index.php api/ai.php` dan `node --check assets/js/*.js`).
- Pastikan `?v=...` di `index.html` & `sw.js` serta `CACHE_NAME` di `sw.js` sudah sinkron bila ada perubahan CSS/JS.
- Uji tampilan 3 bahasa (ID / EN / AR + RTL) dan cek tidak ada error konsol browser pada rute utama serta halaman mandiri yang terdampak.
