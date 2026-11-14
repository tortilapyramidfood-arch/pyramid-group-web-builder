# AKU MUSLIM — paket deployment Production terisolasi

Paket ini dibuat dari landing page AKU MUSLIM yang telah lulus QA browser. File Worker dibatasi untuk route `pyrai.net/aku-muslim` dan `pyrai.net/aku-muslim/*` **tanpa menyentuh Worker/API utama `pyrai.net/*`**, selama konfigurasi route eksisting mengizinkan precedence berdasarkan path.

## Isi
- `public/index.html`, `public/styles.css`, `public/app.js`: landing page yang sama dengan sumber yang diuji
- `worker.js`: Worker untuk route AKU MUSLIM saja
- `wrangler.toml`: route dan static assets terisolasi

## Deployment (hanya sesudah backup dan verifikasi Cloudflare zone)
1. Masuk Cloudflare dengan akun Owner yang memang mengelola `pyrai.net`. Jangan tempel token di chat.
2. Pastikan route `pyrai.net/aku-muslim` dan `pyrai.net/aku-muslim/*` belum dipakai Worker lain. Jika ada, **STOP**, jangan menimpa.
3. Verifikasi route existing `pyrai.net/*` dan binding `BUCKET` Worker utama tidak akan berubah.
4. Ekstrak ZIP paket, buka Terminal/CMD pada folder tempat `wrangler.toml` berada.
5. Jalankan `npx wrangler whoami` dan pastikan akun benar. Kemudian jalankan `npx wrangler deploy --dry-run` (jika tersedia pada versi Wrangler yang digunakan).
6. Jalankan `npx wrangler deploy` **hanya jika audit akun, route, dan dry-run PASS**.
7. Cek `https://pyrai.net/aku-muslim/`, `/aku-muslim/styles.css`, `/aku-muslim/app.js`, `https://pyrai.net/`, `https://pyrai.net/api/settings` dan `https://owner.pyrai.net/`.
8. Jika terjadi gangguan, hapus/nonaktifkan **hanya** route Worker `pyrai-aku-muslim-landing`; jangan ubah Worker utama atau R2.

## Keterangan produk
Landing masih menjelaskan bahwa AKU MUSLIM dalam pengembangan. Jadwal ibadah, kompas, tajwid, dan zakat adalah contoh/simulasi; tidak ada koneksi audio atau aplikasi unduhan nyata. HTML masih `noindex`. Jangan mengubah status menjadi aplikasi siap unduh sebelum release resmi.

**Paket ini sendiri bukan bukti Production telah ter-deploy.** Deployment membutuhkan akses Cloudflare yang tidak disertakan di source/GitHub dan harus diverifikasi pada akun yang tepat.
