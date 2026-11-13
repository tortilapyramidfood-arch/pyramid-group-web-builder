# Mengimpor source ke Google AI Studio

Panduan ini memindahkan source untuk dibaca/dikembangkan di Gemini. Ini tidak memindahkan hosting, R2, autentikasi, DNS, atau data pelanggan.

## Pilihan A — Import ZIP

1. Simpan ZIP dan ekstrak di perangkat Anda.
2. Buka Google AI Studio → **Build**.
3. Gunakan opsi tambah file/upload untuk mengimpor source ZIP jika opsi tersebut tersedia pada akun Anda.
4. Minta Gemini melakukan audit/read-only terlebih dahulu. Jangan langsung memerintahkannya mengubah arsitektur, menghapus file, menulis ke R2, atau deploy.
5. Setelah AI Studio mengindeks source, tentukan perubahan pada branch/repo terpisah dan review diff sebelum memakai.

## Pilihan B — Repository GitHub privat

Google mendokumentasikan import repository dari **Build → Add files (+) → Import from GitHub** dan sinkronisasi GitHub melalui tab GitHub di Settings. Paket ini belum memiliki repository GitHub baru karena konektor yang tersedia dapat membaca repo, tetapi tidak menyediakan operasi pembuatan repository privat.

Setelah Owner membuat repository privat `pyramid-group-web-builder` di akun/organisasi yang tepat:

1. Upload isi folder paket ke repository privat.
2. Buat branch `gemini-development` dari commit awal.
3. Di AI Studio Build pilih **Add files (+) → Import from GitHub** lalu pilih repository privat.
4. Pastikan akun GitHub yang tersambung ke AI Studio memiliki akses ke repo privat.
5. Jika AI Studio tidak memberi pilihan branch yang dituju, jangan sinkronkan perubahan ke branch default. Ekspor hasil sebagai ZIP dan review di branch `gemini-development` melalui Git lokal.

Panduan resmi: <https://ai.google.dev/gemini-api/docs/aistudio-build-mode>

## Prompt aman untuk sesi pertama Gemini

```text
Audit source Pyramid Group yang saya impor tanpa mengubah file. Pertahankan arsitektur existing:
- Cloudflare Worker utama menyajikan website dan API.
- R2 binding BUCKET menyimpan settings/media.
- Owner Control Center adalah Worker terpisah yang memakai API Worker utama.
Jangan mengganti desain, menyederhanakan fitur, membuat backend/database baru,
mengubah API, memakai secret Production, menghubungkan transaksi nyata, atau deploy.
Laporkan struktur, alur data, bagian yang tidak dapat dijalankan di AI Studio,
lalu buat usulan perubahan sebagai diff untuk branch gemini-development saja.
``` 

## Keterbatasan runtime

Build Mode AI Studio membuat lingkungan web Node.js/React untuk app baru. Source ini menggunakan HTML/JS statis, build script Python, dan Cloudflare Worker APIs/R2. Gemini dapat membaca dan mengedit source, tetapi preview Node AI Studio tidak otomatis menyediakan binding R2, Cloudflare Access, atau secret Worker. Jalankan fungsi Worker hanya di lingkungan Cloudflare lokal/staging yang terisolasi; jangan memasukkan credential Production ke prompt atau file AI Studio.
