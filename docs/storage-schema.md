# Penyimpanan dan bentuk data

Tidak ada tabel SQL atau migrasi database di source yang diperiksa. Worker memakai objek JSON dan media dalam R2 melalui binding `BUCKET`.

| R2 key | Isi | Catatan |
|---|---|---|
| `cms/site-settings.json` | Objek pengaturan berbasis key situs | Satu dokumen berisi beberapa site key, bukan satu objek per domain |
| `cms/website-design-service-settings.json` | Brand, CTA, warna, SEO, layanan, dan galeri Website Design Service | Rekaman terpisah dari settings situs biasa |
| `integrations/scalev.json` | IV, ciphertext, dan waktu pembaruan | API key Scalev dienkripsi AES-GCM; secret enkripsi berada di Worker runtime |
| `media/{uuid}.{jpg|png|webp|avif|mp4|webm}` | File media | Media disajikan publik melalui `/media/*` |

## Key situs

`site-settings.json` dapat memuat: `home`, `tortila`, `villa`, `frozen`, `rental`, `commerce`, `ef`, dan `webai`.

Field bersama termasuk judul/lead/CTA, warna aksen, kontak, SEO, video hero, pilihan gateway, layout, warna latar/teks, gambar/logo, dan visibilitas bagian. `villa` dapat memuat `villaConfig` (tipe, fasilitas, harga, kapasitas, galeri). `tortila` dapat memuat `tortilaConfig` (informasi usaha, area, produk, galeri). Field yang diterima divalidasi di `validSettings()`.

`website-design-service-settings.json` memakai field yang divalidasi oleh `validWebsiteServiceSettings()`: `brand`, `serviceName`, `whatsappOfficial`, `heroHeadline`, `heroLead`, `primaryCta`, `accentColor`, `seoTitle`, `seoDescription`, `services`, dan `templates`.

## Data yang tidak diekspor

Paket tidak mengambil isi objek R2. Artinya nilai Owner yang sedang tersimpan, secret Scalev terenkripsi, dan media yang diunggah setelah source snapshot tidak ada di ZIP. Tidak ada data pelanggan dari database yang dipindahkan.
