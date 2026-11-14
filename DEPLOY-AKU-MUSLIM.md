# Terbitkan AKU MUSLIM ke PYRAI.NET — panduan Owner

**Target:** https://pyrai.net/aku-muslim/

**Batas perubahan:** hanya Worker `pyrai-aku-muslim-landing` dan rute:
- `pyrai.net/aku-muslim`
- `pyrai.net/aku-muslim/*`

Source siap pakai dipin ke commit `302644320f3ae679280b107adb316bc3fa40eaf3` di `gemini-development`. File workflow pada branch `main` hanya diaktifkan dengan tombol manual; **tidak otomatis deploy karena commit/push**.

## Persiapan sekali saja

1. Login Cloudflare dan pilih **website pyrai.net** yang benar. Di bagian Overview, salin **Account ID** dan **Zone ID** (jangan kirim nilai ke chat).
2. Buat **API Token** Cloudflare baru dengan hak minimum untuk Worker dan routes zona yang benar. Gunakan template resmi **Edit Cloudflare Workers**, batasi ke akun dan zona pyrai.net, dan pastikan izin membaca zone serta routes tersedia. Jangan menggunakan Global API Key. 
3. Buka GitHub repository `tortilapyramidfood-arch/pyramid-group-web-builder` → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Buat tiga **secret**, masing-masing:
   - `CLOUDFLARE_API_TOKEN` = token Cloudflare tersebut
   - `CLOUDFLARE_ACCOUNT_ID` = Account ID dari akun yang tepat
   - `CLOUDFLARE_ZONE_ID` = Zone ID untuk pyrai.net

**Nilai secret tidak boleh dimasukkan dalam README, source code, issue, chat, atau screenshot publik.**

## Jalankan

1. Buka **Actions** di repository GitHub dan pilih **Deploy AKU MUSLIM to PYRAI.NET (Manual)**.
2. Klik **Run workflow**, gunakan branch **main**.
3. Ubah pilihan konfirmasi dari `CANCEL` menjadi `DEPLOY-AKU-MUSLIM`, kemudian klik **Run workflow**.
4. Tunggu halaman workflow GitHub memperlihatkan status **success**. Baca logs khususnya langkah pemeriksaan **Verify live site and unrelated PYRAI.NET services**.

## Pemeriksaan pengaman otomatis

Workflow menghentikan deployment apabila:

- Salah satu secret belum tersedia.
- Zone Cloudflare bukan `pyrai.net`, Account ID tidak cocok, atau zone tidak aktif.
- Rute `/aku-muslim` digunakan Worker lain atau ada rute khusus lain yang bertabrakan.
- Homepage `pyrai.net/` atau endpoint `/api/settings` tidak sehat.
- Build, Playwright desktop 1440 px / mobile 390 px, sintaks JS, atau Wrangler dry-run gagal.

Setelah deployment, workflow mengecek HTML AKU MUSLIM, CSS, JS, homepage PYRAI.NET, dan API settings. **Hanya status success dengan verifikasi tersebut yang boleh dilaporkan sebagai Production LIVE**.

Jika terjadi kegagalan setelah langkah Deploy Worker, tinjau rute khusus AKU MUSLIM di Cloudflare untuk rollback, **jangan menghapus Worker utama atau binding R2**.

## Fitur dan SEO

Halaman ini adalah landing page AKU MUSLIM, bukan aplikasi ibadah Production yang sudah lengkap. Jadwal salat contoh, tajwid ilustratif, kalkulator, dan kompas tidak boleh dianggap data nyata sebelum integrasi dan verifikasi agama selesai. Halaman tetap `noindex,nofollow` sampai aplikasi benar-benar siap dipublikasikan.

## Tautan

- Workflow: https://github.com/tortilapyramidfood-arch/pyramid-group-web-builder/actions/workflows/deploy-aku-muslim-production.yml
- Pengaturan secrets: https://github.com/tortilapyramidfood-arch/pyramid-group-web-builder/settings/secrets/actions
- Cloudflare Workers Actions docs: https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/
