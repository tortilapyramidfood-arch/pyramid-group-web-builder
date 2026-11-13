# Inventaris source

## Source yang ditemukan

| Komponen | Source/version | Isi |
|---|---|---|
| Website utama PYRAI.NET | v18, `b38e00c8eabda645950f9ef4ca05693bd5439e2f` | Frontend utama dan landing pages usaha, build scripts, Cloudflare Worker, API, serta asset |
| Owner Control Center | v12, `49f839e278dd68f3a6a7cdbd0861d01206af8f26` | Panel Owner, worker proxy, kontrol konten tiap site key, dan PWA |
| Backend | Bagian dari Worker PYRAI.NET v18 | API untuk settings, media, Website Design Service, dan pembacaan produk Scalev |
| Database | Tidak ada database SQL pada source ini | Data persisten dibaca/ditulis melalui objek JSON di R2 |
| Media | R2 `BUCKET` pada Worker utama | File di prefix `media/`; asset source website juga disertakan pada paket |

Tidak ada `package.json`, package npm wajib, file migrasi SQL, atau service backend terpisah pada snapshot sumber yang diperiksa. Build halaman menggunakan Python standard library. `Pillow` dan `ffmpeg` hanya diperlukan bila video hero dibuat ulang.

## Struktur folder utama

```text
apps/
  pyrai-site-v18/
    content/businesses.json
    scripts/build.py
    scripts/build_worker.py
    worker/index.js
    dist/...
    website-design-service/...
  owner-control-center-v12/
    worker/index.js
    scripts/build_worker.py
    dist/index.html
    dist/assets/...
    dist/server/index.js
docs/...
```

`dist/` berisi keluaran/asset yang terbit dan dipakai build Worker; source sebenarnya juga disertakan di `scripts/`, `worker/`, `content/`, dan `website-design-service/`.
