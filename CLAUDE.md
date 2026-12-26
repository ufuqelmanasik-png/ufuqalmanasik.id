# CLAUDE.md — Ufuq Almanasik (`ufuqalmanasik.id`)

## Gambaran Proyek
Website resmi **Ufuq Almanasik (شركة أفق المناسك للخدمات التجارية)** untuk layanan Haji, Umroh, transportasi darat Makkah–Madinah, hotel, visa, ziarah, serta portal investasi & kerja sama Indonesia–Arab Saudi.

## Stack & Hosting
- **Hosting**: Hostinger Premium Shared Hosting (`public_html`, PHP 8 + MySQL, tanpa Node.js/npm build step di server).
- **Deploy**: GitHub Private Repo → Hostinger hPanel **Advanced → Git** (Auto-Deploy Webhook ke `public_html`).
- **Keamanan Kritis**: `api/config.php` **DIABAIKAN oleh `.gitignore`** dan hanya ada di server Hostinger. JANGAN pernah membuat, menimpa, atau meng-commit `api/config.php`.

## Arsitektur Hybrid Modular
- `index.html` — Kerangka SPA utama (~47 KB), 7 tab navigasi bawah (`Beranda, Layanan, Paket, Transport, Hitung, Edukasi, Investasi`).
- `paket.html`, `investasi.html`, `portal.html`, `about.html`, `contact.html`, `terms.html`, `privacy.html` — Halaman HTML mandiri (SEO & bookmarkable, tersinkronisasi live ke `/api/index.php?action=bootstrap`).
- `assets/css/` — `base.css`, `theme.css`; dan `assets/pages.css` untuk halaman mandiri.
- `assets/img/` — `apple-touch-icon.png`, `brand-logo.webp`, `hero-visual.webp`.
- `assets/js/` (urutan `defer` deterministik):
  1. `seed-data.js` — Data awal layanan & paket.
  2. `core-i18n.js` — Kamus i18n statis ID / EN / AR.
  3. `cms.js` — Engine CMS (`#/kelola`), termasuk 4 tab Investasi (`inv_config`, `inv_horizon`, `inv_deal`, `inv_faq`) dan sanitasi branding otomatis pada data CMS live.
  4. `portal-admin.js` — Router, tampilan publik, auth, 9 Bidang PIC + SOP, isolasi order, koordinasi konten antar-PIC.
  5. `invest-auth.js` — Halaman `#/investasi`, `#/investor`, Simulator Proyeksi, Clue 5 Pilar Arab Saudi, dan Kit Proposal Siap Kirim (khusus Super Admin & PIC Investasi).
  6. `chat-tools.js` — Layanan chat PIC Al Ufuq, kalkulator, transport, jadwal, bootstrap server.
  7. `auto-i18n.js` — Mesin terjemahan otomatis DOM 3 bahasa (ID / EN / AR) untuk SPA & halaman mandiri dengan cache `localStorage` (`ufuq_auto_tr_v3`), sanitasi branding otomatis, + `api/ai.php?action=translate_batch` (cache MySQL `ufuq_tr_cache`).
  8. `webmcp-sw.js` — WebMCP read-only tools & registrasi Service Worker (`sw.js`).
- `.github/workflows/i18n-guard.yml` — Guard CI otomatis pada push/PR ke `main` (`node --check`, validasi JSON, blokir `api/config.php`/`.env`, blokir istilah terlarang, sinkronisasi `?v=`).
- `api/` — `index.php` (REST API PHP + MySQL, RBAC 9 Bidang PIC, isolasi order `ufuq_enforce_order_division()`), `ai.php` (Gemini chat, antrean review, dan `translate_batch` dengan cache MySQL), `.htaccess` (memblokir akses publik ke `config.php`, `schema.sql`, `install.php`).

## Aturan Produk & Branding (WAJIB DIPATUHI)
1. **Branding PIC Al Ufuq**: Hilangkan semua istilah teknis "AI Agentic", "Multi-Agent", atau "Hermes" dari tampilan pengguna. Gunakan **"PIC Al Ufuq"** (ID), **"PIC Al Ufuq"** (EN), dan **"فريق أفق المناسك"** (AR).
2. **3 Bahasa Otomatis (ID / EN / AR)**: Setiap teks UI, tombol, kartu, dan konten baru (termasuk dari CMS/database `CMS.siteText`) wajib tampil konsisten dalam 3 bahasa (RTL penuh untuk AR). Jangan sisakan teks Indonesia di tampilan EN/AR.
3. **Isolasi RBAC 9 Bidang PIC**: Order transportasi (sewa kendaraan/armada) tidak boleh masuk ke bidang Investasi (`investment`). Tab *Proposal Siap Kirim* hanya tampil untuk `super_admin` dan PIC `investment`.
4. **Cache Busting**: Setiap perubahan pada `assets/css/*`, `assets/pages.css`, atau `assets/js/*`, naikkan query `?v=...` di `index.html`, halaman mandiri terkait, dan `PRECACHE_URLS` + `CACHE_NAME` di `sw.js`.
