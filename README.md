# Pyramid Group Web Builder — Source Export

Paket ini menggabungkan source asli **PYRAI.NET v18** dan **Owner Control Center v12**. Source diambil dari snapshot proyek yang tercatat di Sites, bukan dibuat ulang dari HTML hasil crawler. Riwayat Git dan kredensial tidak disertakan.

## Isi paket

- `apps/pyrai-site-v18/` — website utama, landing page/subdomain, build scripts, Cloudflare Worker yang juga menangani API, dan aset situs.
- `apps/owner-control-center-v12/` — frontend Owner v12, Cloudflare Worker Owner, build script, manifest PWA, service worker, dan ikon instalasi HP.
- `docs/` — arsitektur, API, penyimpanan, keamanan, pemetaan domain, dan panduan Google AI Studio.
- `.env.example` — nama variabel runtime dengan nilai kosong; tidak berisi kredensial.
- `SOURCE_PROVENANCE.txt` — versi dan commit sumber yang diekspor.

## Build lokal

Build situs utama memakai Python standard library:

```bash
cd apps/pyrai-site-v18
python3 scripts/build.py
python3 scripts/build_worker.py
```

Build Owner memakai Python standard library dan aset yang sudah ada di `dist/`:

```bash
cd apps/owner-control-center-v12
python3 scripts/build_worker.py
```

Generator video opsional memerlukan Pillow dan `ffmpeg`; lihat `requirements-optional.txt`. Tidak ada package npm wajib di source yang diekspor.

## Batas penting

- API, halaman Owner, dan media produksi memakai Cloudflare Worker/R2. File ZIP ini **tidak berisi objek R2, konfigurasi rahasia Cloudflare, sesi Owner, kredensial Scalev, atau data pelanggan**.
- Backend API berada di `apps/pyrai-site-v18/worker/index.js`; tidak ditemukan service backend terpisah, database SQL, atau migrasi SQL.
- Owner Worker v12 meneruskan API admin ke `https://pyrai.net`. Jangan jalankan Worker Owner ini dengan token aktif di luar Cloudflare produksi yang terlindungi.
- Koneksi Scalev di backend saat ini memvalidasi key dan membaca daftar produk. Source ini tidak menyediakan endpoint checkout, pembayaran, refund, atau webhook transaksi.
- Source-defined subdomain tidak berarti seluruh DNS-nya aktif. Status domain yang terverifikasi dicatat di `docs/domain-and-settings-map.md`.

Mulai membaca dari `docs/source-inventory.md`, lalu `docs/gemini-ai-studio-migration.md` sebelum mengubah source.
