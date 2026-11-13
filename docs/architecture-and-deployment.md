# Arsitektur dan deployment

## Alur aplikasi

1. Cloudflare Worker PYRAI.NET menyajikan halaman statis dari asset yang dibundel ke `dist/server/index.js`.
2. Worker yang sama menangani `/api/settings`, `/api/website-service/settings`, endpoint admin, dan `/media/*`.
3. Worker utama memakai binding R2 bernama `BUCKET`.
4. Owner Control Center adalah proyek Worker/Site terpisah. Owner mengirim permintaan admin ke `https://pyrai.net` dan menambahkan `Authorization: Bearer …` dari secret runtime `PYRAI_BACKEND_TOKEN`.
5. Pengunjung publik dapat membaca konfigurasi tampilan tertentu. Endpoint admin membutuhkan bearer token; halaman Owner juga berada di balik akses privat Sites.

## Hosting yang dapat dibuktikan dari source/metadata

- PYRAI.NET dan Owner terbit melalui Cloudflare Worker/Sites.
- `apps/pyrai-site-v18/.openai/hosting.json` mencatat binding R2 `BUCKET`.
- `apps/owner-control-center-v12/.openai/hosting.json` tidak mendeklarasikan binding R2; Owner menyimpan data melalui API Worker utama.
- Tidak ditemukan D1, database SQL, migrasi, atau file konfigurasi `wrangler` Production dalam source. Konfigurasi rahasia dan binding aktif di akun Cloudflare dikelola di luar repository.
- Nama secret dan binding diketahui dari kode; nilainya tidak disertakan.

Jangan mengubah nama Worker, binding, routes, DNS, secrets, atau environment Production ketika mengimpor source ini ke alat lain. Gunakan environment terpisah dan data sintetis untuk eksperimen.

## Tidak termasuk

ZIP tidak membawa state objek R2 Production, konfigurasi API Cloudflare, token Scalev terenkripsi, secret Worker, DNS records, atau session/access allowlist. File-file tersebut bukan bagian source yang dapat diekspor dari checkout ini dan sengaja tidak disalin.
