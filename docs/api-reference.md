# Ringkasan API source

Semua endpoint ini berasal dari `apps/pyrai-site-v18/worker/index.js`.

| Method | Path | Akses | Fungsi |
|---|---|---|---|
| GET | `/api/settings` | Publik | Membaca pengaturan tampilan per site key |
| GET | `/api/website-service/settings` | Publik | Membaca konfigurasi Website Design Service |
| GET/PUT | `/api/admin/settings` | Bearer token | Membaca/menyimpan pengaturan situs |
| GET/PUT | `/api/admin/website-service/settings` | Bearer token | Membaca/menyimpan pengaturan Website Design Service |
| POST | `/api/admin/media` | Bearer token | Upload JPG/PNG/WebP/AVIF (maks. 15 MB) atau MP4/WebM (maks. 80 MB) ke R2 |
| GET | `/media/{uuid}.{ext}` | Publik | Membaca media yang sebelumnya diunggah |
| GET | `/api/admin/scalev/status` | Bearer token | Status koneksi Scalev |
| POST | `/api/admin/scalev/connect` | Bearer token | Memvalidasi API key Scalev dan menyimpan bentuk terenkripsi |
| POST | `/api/admin/scalev/disconnect` | Bearer token | Menghapus objek koneksi Scalev dari R2 |
| GET | `/api/admin/scalev/products` | Bearer token | Membaca daftar produk dari Scalev API v3 |

Worker Owner memakai proxy untuk `/api/admin/*`. Jangan menaruh bearer token di frontend, prompt Gemini, repository, atau file konfigurasi yang dikomit.

Tidak ditemukan endpoint checkout, create payment, refund, webhook, atau pemindahan dana di source Worker ini. Field `paymentGateway` pada pengaturan tampilan tidak dengan sendirinya mengaktifkan transaksi.
