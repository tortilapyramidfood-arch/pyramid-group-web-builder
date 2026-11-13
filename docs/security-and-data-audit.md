# Audit keamanan dan data export

## Yang diperiksa

- Snapshot PYRAI.NET v18 dan Owner v12; source code, file konfigurasi, asset, serta nama file environment/database.
- Source mengandalkan secret runtime Cloudflare berikut: `PYRAI_BACKEND_TOKEN` dan `SCALEV_ENCRYPTION_KEY`. Nilai secret tidak ada di paket.
- Tidak ditemukan file `.env` aktif atau migrasi/database SQL yang perlu disertakan.
- Tidak mengekspor objek R2 Production, kredensial Scalev, daftar pelanggan, data pembayaran, akun Owner, cookies, atau riwayat Git.
- File `.git`, cache Python, file sementara, ZIP lain di workspace, dan screenshot percakapan tidak dimasukkan.

## Batas keamanan aplikasi yang terlihat pada source

- Endpoint `/api/admin/*` memerlukan bearer token; Owner Worker mengambil token dari secret runtime dan meneruskannya ke backend.
- Pengaturan publik serta media dapat dibaca tanpa bearer token sesuai route source.
- API Scalev pada source ini hanya untuk cek koneksi dan membaca produk; tidak ada endpoint transaksi.
- R2 menyimpan konfigurasi CMS dan media; salinan runtime Production tidak dapat diverifikasi/diekspor dari source checkout.
- `owner-control-center-v12/worker/index.js` memiliki origin backend tetap `https://pyrai.net`. Jangan menjalankan Worker Owner source ini secara lokal dengan secret Production; lakukan isolasi konfigurasi sebelum eksperimen.

Audit ini memastikan tidak ada nilai secret yang sengaja dimasukkan dalam arsip. Tetap perlakukan source dan data bisnis nonpublik sebagai rahasia perusahaan.
