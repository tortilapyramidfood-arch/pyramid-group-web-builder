# Pyramid Group — WEBSITE DESIGN SERVICE (Preview)

Landing page statis interaktif untuk **jasa pembuatan website**, sebagai layanan jasa yang berdiri sendiri. Nama **Rental Pyramid** tidak digunakan. Galeri memakai 10 tangkapan layar dari Owner, dipotong dan dioptimasi menjadi WebP. Gambar dilabeli **referensi desain**; bukan portofolio pelanggan.

## Menjalankan Preview

```bash
cd website-design-service
python -m http.server 8000
```

Buka `http://localhost:8000` pada browser. File `index.html` juga dapat dibuka langsung, dengan keterbatasan keamanan lokal browser untuk fitur copy-to-clipboard.

## Owner config (persiapan integrasi)

Ubah `config.js` sebagai **satu sumber data harga, fasilitas, FAQ, ketentuan, galeri, dan nomor WhatsApp**. `whatsappOfficial` dikosongkan secara sengaja; pengiriman WhatsApp hanya tampil setelah Owner mengonfigurasi nomor resmi. Kalkulator menampilkan harga awal add-on, bukan penawaran final. Domain, hosting, integrasi, AI, OTA, dan pembayaran harus dikutip terpisah saat biayanya belum diketahui.

## Batas Preview dan hal yang belum tersambung

- Form hanya menghasilkan **ringkasan di browser** dan tombol copy; tidak mengirim ke Owner, menyimpan ke database, ataupun melakukan transaksi.
- Sistem pemesanan, CRM, paket/produk Scalev khusus jasa website, OTP, Owner Control Center, analytics eksternal, gateway, webhook, domain, hosting dan integrasi API **belum terhubung**.
- Tidak ada kredensial / kunci API dalam source code.
- Copywriting legal dan refund perlu persetujuan Owner dan peninjauan hukum sebelum menerima pembayaran.
- Gambar referensi berasal dari materi yang Owner berikan; untuk publikasi eksternal harus dipastikan ada hak penggunaan yang sesuai.
- Jangan deploy Production tanpa izin eksplisit Owner.

## Peta file

- `index.html` — struktur landing page, meta SEO, formulir, navigasi.
- `styles.css` — desain mobile-first, desktop/tablet, tabel geser, CTA.
- `config.js` — data Owner, 7 paket, 12 add-on, 10 referensi, 18 FAQ, ketentuan.
- `app.js` — rendering paket, filter, galeri lightbox, kalkulator, form dan validasi.
- `assets/*.webp` — 10 gambar referensi teroptimasi dari screenshot yang disediakan.
- `tests/` — bukti pengujian browser.

## Langkah integrasi layanan saat tersedia

1. Audit arsitektur Owner/Tenant yang benar-benar ada, tanpa mengubah Production.
2. Hubungkan `config.js` ke endpoint Owner konfigurasi yang aman, berversi dan tervalidasi.
3. Simpan permintaan penawaran melalui backend (auth, rate-limit, anti-spam, encryption/log privacy, status dan notifikasi Owner).
4. Tampilkan penawaran final yang disetujui → pembayaran DP untuk **produk jasa website** yang sesuai, bukan produk langganan platform.
5. Tambahkan dashboard order lifecycle, revisi, serah terima, garansi dan maintenance.
6. Audit keamanan, privasi, kebijakan refund dan lisensi aset sebelum meminta izin deploy.
