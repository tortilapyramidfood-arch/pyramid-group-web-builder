# Laporan verifikasi export

Tanggal audit: 13 November 2026 (Asia/Jakarta)

## Kelengkapan source

- PYRAI.NET v18: 150 file terlacak pada commit sumber asli.
- Owner Control Center v12: 18 file terlacak pada commit sumber asli; berkas cache Python dikeluarkan.
- Build output Worker tersedia untuk kedua proyek dan dibuat ulang dari source sebelum pengemasan.
- Source memuat halaman utama dan konten usaha, asset/template, Owner, API Worker, media defaults, dan source Website Design Service.
- Tidak ada repository GitHub Pyramid Group terpisah yang dapat digunakan oleh konektor pada sesi ini; tidak ada source yang diunggah ke repo webAI atau EF Bimbel.

## Hasil build dan pemeriksaan

| Pemeriksaan | Hasil |
|---|---|
| `scripts/build.py` PYRAI.NET | LULUS; 7 halaman usaha dibuat |
| `scripts/build_worker.py` PYRAI.NET | LULUS; 116 asset dibundel |
| `scripts/build_worker.py` Owner | LULUS; 13 asset dibundel |
| Python compile check untuk build scripts | LULUS |
| JavaScript syntax check untuk dua Worker dan aset PWA | LULUS |
| Manifest PWA valid JSON | LULUS |
| Smoke API dengan R2 palsu/lokal | 8/8 lulus: public settings, admin auth 401, tulis/baca data sintetis, Scalev disconnected, static home, manifest, service worker |
| Uji Scalev/transaksi eksternal | Tidak dijalankan; tidak ada transaksi atau API Scalev nyata |
| Uji baca/tulis R2 Production, Cloudflare Access, dan login Owner | Tidak dijalankan |

Smoke test menggunakan token lokal sintetis dan bucket in-memory. Tidak ada permintaan jaringan ke Scalev atau API Production.

## Audit paket

- Tidak ditemukan file `.env` aktif, private key, kunci provider berpola umum, atau nilai bearer token literal pada source export.
- Tidak ada dump R2, database pelanggan, data pembayaran, token Scalev, cookie, file Git history, screenshot, atau file sementara yang dikemas.
- Scan email hanya menemukan placeholder input pada formulir Website Design Service; bukan alamat email nilai pelanggan.
- Tidak ditemukan EXIF GPS pada gambar yang dikemas.

## Batas eksekusi di Google AI Studio

- AI Studio dapat mengimpor/membaca source, tetapi runtime Node/React AI Studio tidak otomatis menyediakan Cloudflare Worker bindings, R2, aturan akses Owner, atau secret.
- Persistensi konfigurasi/media dan integrasi Scalev tidak dapat diverifikasi atau dijalankan tanpa environment Cloudflare terpisah yang disiapkan Owner.
- Repository privat `pyramid-group-web-builder` dan branch remote Gemini belum dibuat karena GitHub connector tersedia di sesi ini tidak memiliki operasi membuat repository baru.
