# Ufuq Almanasik (`ufuqalmanasik.id`)

Repositori resmi situs web Hybrid Modular **Ufuq Almanasik** (PHP 8 + MySQL + Vanilla JS/CSS).

## Setup GitHub + Hostinger Auto-Deploy + Claude Code
1. Buat repositori **Private** baru di GitHub (mis. `ufuqalmanasik-web`).
2. Di MacBook, buka folder ini di Terminal lalu push:
   ```bash
   git init
   git add .
   git commit -m "Initial hybrid modular release"
   git branch -M main
   git remote add origin https://github.com/<username>/ufuqalmanasik-web.git
   git push -u origin main
   ```
3. Di **Hostinger hPanel → Advanced → Git**:
   - Hubungkan repositori GitHub (`main`) dengan direktori deploy ke `public_html`.
   - Salin **Webhook URL** dari Hostinger ke **GitHub Repo → Settings → Webhooks** agar setiap `git push` otomatis ter-deploy ke server.
   - Pastikan `public_html/api/config.php` tetap ada di server (diabaikan oleh `.gitignore`).
4. Jalankan **Claude Code** (`claude`) di folder proyek pada MacBook Anda — file `CLAUDE.md` akan otomatis dibaca sebagai panduan penuh proyek.
