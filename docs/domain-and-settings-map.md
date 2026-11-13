# Pemetaan domain dan pengaturan

## Pemetaan yang didefinisikan source Owner

| Site key Owner | Host/path yang dituju oleh source | Status berdasarkan metadata Site saat audit |
|---|---|---|
| `home` | `pyrai.net` | Domain aktif pada Site utama |
| `tortila` | `tortilapyramid.pyrai.net` | Domain aktif pada Site utama |
| `villa` | `pyramidvilla.pyrai.net` | Domain aktif pada Site utama |
| `rental` | `buatwebsite.pyrai.net` dan halaman `/rental/` | Domain aktif pada Site utama |
| `frozen` | `frozen.pyrai.net` | Ada site key/halaman; tidak terdaftar sebagai custom domain di Site utama saat audit |
| `commerce` | `commerce.pyrai.net` | Ada site key/halaman; tidak terdaftar sebagai custom domain di Site utama saat audit |
| `ef` | `ef.pyrai.net` | Ada site key/halaman; tidak terdaftar sebagai custom domain di Site utama saat audit |
| `webai` | `webai.pyrai.net` | Ada site key/halaman; tidak terdaftar sebagai custom domain di Site utama saat audit |
| — | `www.pyrai.net` | Domain alias aktif pada Site utama |

`owner.pyrai.net` adalah proyek Owner terpisah dan tidak menjadi site key di CMS utama. Domain tersebut terdaftar aktif pada proyek Owner. Status di tabel bersumber dari daftar custom domain Sites; tabel bukan pemeriksaan DNS pihak ketiga.

## Isolasi pengaturan

UI Owner memilih satu site key dan mengirim datanya melalui `/api/admin/settings`. Backend menyimpan key-key itu bersama dalam satu objek R2 `cms/site-settings.json`. Jadi pemisahan logis berasal dari key JSON, bukan prefix R2 terpisah per domain. Website Design Service disimpan di objek R2 tersendiri.

Source mencakup kode/settings defaults untuk site key, tetapi tidak menyertakan konfigurasi aktual yang kini tersimpan di R2.
