# PYRAI.NET — Pyramid Group Website Preview

## Isi proyek

- `dist/index.html`: portal utama Pyramid Group.
- `dist/<usaha>/index.html`: landing page usaha pada preview.
- `dist/subdomains/<usaha>/`: salinan root-ready untuk dipisahkan ke subdomain usaha setelah domain dan hosting disetujui.
- `dist/owner/`: panel Owner pratinjau untuk mengatur judul, ringkasan, warna, CTA, SEO dasar, video hero, dan pilihan gateway.
- `dist/assets/hero-pyramid.mp4`: video hero abstrak brand Pyramid, loop 6 detik, tanpa audio.
- `content/businesses.json`: data konten tiap usaha.

## Build

Jalankan:

```bash
python3 scripts/build.py
```

Untuk membuat ulang video hero dari ilustrasi gerak yang disertakan dalam generator:

```bash
python3 scripts/make_hero_video.py
python3 scripts/build.py
```

Generator video memerlukan Python Pillow dan `ffmpeg` dengan encoder H.264.

## Batasan pratinjau dan langkah Owner

- Semua halaman memakai `noindex` dan `robots.txt` menutup crawler selama masih pratinjau.
- Panel Owner menyimpan perubahan di `localStorage` browser yang sedang dipakai dan mendukung ekspor/impor JSON. Ini belum merupakan CMS/database pusat, sinkronisasi lintas domain, atau autentikasi Owner produksi.
- Video lokal yang dipilih di panel hanya untuk pratinjau browser. Untuk dipakai di situs, unggah video ke penyimpanan hosting yang disetujui, lalu isi URL HTTPS.
- Tautan kontak, harga, katalog Frozen/Rental/Commerce, lokasi, jadwal, ketersediaan, dan merchant gateway belum dikonfigurasi. Tidak ada transaksi atau checkout aktif.
- Pilihan gateway di panel hanya catatan pratinjau; integrasi, webhook, rekonsiliasi, refund, dan aktivasi akses belum dibuat.
- Domain khusus belum dihubungkan. Periksa data halaman, akses Owner, DNS, konten legal, SEO, serta alur pembayaran sebelum publikasi.
- Jangan membuka akses publik untuk `/owner/` sebelum autentikasi dan penyimpanan server ditambahkan.
