# Bloom & Petal Florist

Katalog produk UMKM florist — Next.js (App Router) + Tailwind CSS + Neon Postgres.

## Jalankan lokal
```bash
npm install
cp .env.example .env      # isi DATABASE_URL dari Neon
npm run dev
```
Tabel `products` dibuat otomatis dan diisi 5 data awal jika masih kosong.

## Deploy ke Vercel
1. Push ke GitHub, import project di Vercel.
2. Tambahkan integrasi **Neon** (Storage) atau isi env var `DATABASE_URL` secara manual.
3. Deploy. Cek `https://<domain>/health` → `{"status":"ok","database":"connected"}`.
