# AKU MUSLIM — Landing page PYRAI.NET (Preview)

Lokasi halaman pada build: `/aku-muslim/`. Menuju halaman melalui kartu **AKU MUSLIM** pada homepage `/#usaha`.

## Source

- `index.html`, `styles.css`, `app.js`: landing page HTML/CSS/JavaScript mandiri tanpa runtime React.
- `design-source/App.jsx`: salinan referensi source React yang diunggah Owner; **tidak** ikut dipublikasikan sebagai aset situs.
- `../scripts/build.py`: mengemas 3 file landing page ke `dist/aku-muslim/` dan menghasilkan kartu homepage dan sitemap.
- `../scripts/build_worker.py`: mengemas semua aset `dist` termasuk `/aku-muslim/` ke Worker staging, jika build dijalankan.

## Batasan kejujuran & keselamatan

- `noindex,nofollow`: halaman ini Preview internal, belum boleh diumumkan sebagai aplikasi publik.
- Jadwal salat adalah **data simulasi statis**, tidak berdasarkan tanggal/lokasi saat ini.
- Kompas hanya ilustrasi, belum GPS/magnetometer. Audio belum disediakan.
- Bacaan Quran hanya contoh penggalan. Warna tajwid adalah ilustrasi belum tervalidasi.
- Pelacak ibadah di browser tidak menyimpan progres; angka pekanan hanya contoh.
- Kalkulator menghitung 2,5% pendapatan kotor sebagai **simulasi**; nisab resmi wajib diisi pengguna dan dinilai berdasarkan ketentuan resmi; jangan digunakan sebagai fatwa.
- Tombol unduhan dan statistik/testimoni yang belum terbukti dalam source asli tidak ditampilkan sebagai fitur aktif.

## Pemeriksaan sebelum menggabungkan

1. Jalankan dari folder `apps/pyrai-site-v18`: `python3 scripts/build.py` dan `python3 scripts/build_worker.py`.
2. Pastikan `dist/index.html` memuat kartu AKU MUSLIM dan `dist/aku-muslim/index.html`, `styles.css`, `app.js` semuanya tersedia.
3. Jalankan server static dari `dist`, bukan dari root: `python3 -m http.server 8000 -d dist` (dijalankan dari root `apps/pyrai-site-v18`). Kunjungi `http://localhost:8000/aku-muslim/`.
4. Uji lebar 390px dan 1440px: tautan navigasi, mobile menu, toggle tema, pilihan kota, pergantian ayat, tajwid, checklist, tab ponsel, input kalkulator, dan modal status.
5. Pastikan robot `noindex` masih aktif, tidak ada CTA menuju Play Store/App Store yang belum tersedia, dan tidak ada perubahan pada site Owner, transaksi, atau site bisnis lain.
6. Jangan merge atau deploy ke Production tanpa persetujuan Owner. URL publik `https://pyrai.net/aku-muslim/` **belum aktif** dari patch GitHub ini.
