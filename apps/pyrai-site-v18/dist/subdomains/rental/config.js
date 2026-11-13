/* OWNER CONFIGURATION — single source of truth for pricing and display copy.
 * Owner defaults for the webAI Website Design Service. Live overrides are stored in a dedicated Owner settings record.
 * Empty WhatsApp means the WhatsApp-send action remains unavailable.
 */
window.WDS_CONFIG = {
  brand: 'webAI',
  serviceName: 'WEBSITE DESIGN SERVICE',
  heroHeadline: 'BUAT WEBSITE|PROFESIONAL UNTUK BISNIS ANDA',
  heroLead: 'Dari landing page promosi dan company profile hingga toko online, booking villa, serta dashboard bisnis. Pilih kebutuhan Anda—kami bantu wujudkan website yang siap digunakan.',
  primaryCta: 'Pesan Website',
  accentColor: '#7055ff',
  seoTitle: 'webAI Website Design Service | Jasa Pembuatan Website',
  seoDescription: 'Jasa pembuatan landing page, website UMKM, company profile, katalog, toko online, booking villa, dan website custom. Biaya per proyek mulai Rp750.000.',
  whatsappOfficial: '',
  consultationFreeApproved: false,
  dpPercentProposal: 50,
  bugWarrantyDaysProposal: 30,
  hostingIncluded: 'Sesuai penawaran',
  domainIncluded: 'Sesuai penawaran',
  services: [
    {
      id:'landing', name:'Landing Page Promosi', group:'promosi', icon:'◈', description:'Satu halaman khusus untuk kampanye, promosi, dan konversi calon pelanggan.',
      standard:750000, premium:1500000, pages:'1 halaman', items:'5–10 section', revisions:'2 putaran', tag:'Pilihan hemat',
      standardScope:'1 halaman, 5 section, template profesional, hero, profil usaha, keunggulan, CTA WhatsApp, SEO dasar, responsif.',
      premiumScope:'Sampai 10 section dengan desain lebih personal, galeri, FAQ, testimoni bila tersedia, form lead dan tracking dasar bila kompatibel.',
      features:['1 halaman / 5–10 section','Hero/banner dan profil produk/jasa','Keunggulan, galeri, FAQ, testimoni bila tersedia','Tombol WhatsApp dan pemesanan','Formulir calon pelanggan (sesuai varian)','Link checkout eksternal bila tersedia','Responsif, SEO dasar, SSL sesuai hosting','2 putaran revisi'],
      includes:{cms:'—',seo:'✓',wa:'✓',form:'✓',checkout:'Opsional',stock:'—',booking:'—',analytics:'Opsional',custom:'Dasar'}
    },
    {
      id:'umkm', name:'Website UMKM', group:'promosi', icon:'⌘', description:'Profil bisnis, produk, kontak, serta jalur pemesanan praktis untuk usaha lokal.',
      standard:1500000, premium:3000000, pages:'3–7 halaman', items:'hingga 20 produk', revisions:'2–3 putaran', tag:'Direkomendasikan untuk UMKM', recommended:true,
      standardScope:'3 halaman utama, profil usaha, galeri atau katalog sederhana, WhatsApp, Maps, media sosial, formulir dan SEO dasar.',
      premiumScope:'Sampai 7 halaman, katalog sampai 20 produk/layanan, blog sederhana, panel katalog, analitik dasar, dan 3 putaran revisi.',
      features:['3–7 halaman','Beranda, Tentang, Produk/Layanan, Galeri, FAQ, Kontak','Katalog sederhana sampai 20 produk/layanan','Order WhatsApp dan Google Maps','Jam operasional dan media sosial','Formulir pertanyaan','Pengelolaan konten sederhana sesuai varian','SEO dasar dan 2–3 putaran revisi'],
      includes:{cms:'Opsional',seo:'✓',wa:'✓',form:'✓',checkout:'—',stock:'—',booking:'—',analytics:'Opsional',custom:'Menengah'}
    },
    {
      id:'company', name:'Company Profile', group:'promosi', icon:'▣', description:'Tampilkan profil perusahaan, fasilitas, portofolio dan kredibilitas brand.',
      standard:2500000, premium:5000000, pages:'5–12 halaman', items:'profil dan portofolio', revisions:'3 putaran',
      standardScope:'5 halaman profesional untuk profil perusahaan, layanan, tim/fasilitas, portofolio, form kerja sama, dan SEO on-page.',
      premiumScope:'Hingga 12 halaman, desain lebih custom, CMS, blog/berita, portofolio dinamis, opsi dua bahasa dari konten disetujui, analytics dan Search Console bila dikonfigurasi.',
      features:['5–12 halaman','Profil, sejarah, visi misi, produk/layanan','Portofolio, fasilitas, tim dan struktur organisasi','Dokumen legal/sertifikasi dari pelanggan','Form kerja sama dan download profil PDF','Blog/berita dan panel CMS sesuai varian','SEO on-page, Analytics/Search Console bila diatur','3 putaran revisi'],
      includes:{cms:'✓',seo:'✓',wa:'Opsional',form:'✓',checkout:'—',stock:'—',booking:'—',analytics:'Opsional',custom:'Menengah–tinggi'}
    },
    {
      id:'catalog', name:'Website Katalog Produk', group:'commerce', icon:'▦', description:'Pajang katalog lengkap dengan pencarian, filter dan permintaan penawaran.',
      standard:3000000, premium:6000000, pages:'5–10 halaman', items:'10–100 produk', revisions:'3 putaran',
      standardScope:'5 halaman utama, 10 produk awal, kategori, detail produk, tombol WhatsApp, dan SEO produk.',
      premiumScope:'Sampai 10 halaman, 100 produk awal, pencarian/filter, varian, dashboard katalog, formulir penawaran grosir dan PDF bila tersedia.',
      features:['5–10 halaman utama dan 10–100 produk awal','Foto, detail, spesifikasi dan varian produk','Kategori, pencarian dan filter','Harga atau tombol permintaan harga','Dashboard pengelolaan katalog','WhatsApp dan form penawaran grosir','Katalog PDF jika disediakan, SEO produk','3 putaran revisi; tanpa checkout online bawaan'],
      includes:{cms:'✓',seo:'✓',wa:'✓',form:'✓',checkout:'—',stock:'—',booking:'—',analytics:'Opsional',custom:'Menengah'}
    },
    {
      id:'shop', name:'Toko Online + Checkout', group:'commerce', icon:'◫', description:'Jual produk dengan keranjang, checkout, status pesanan, dan dashboard.',
      standard:5000000, premium:12000000, pages:'5–12 halaman', items:'20–300 produk', revisions:'3–4 putaran',
      standardScope:'Toko dengan 20 produk awal, keranjang, checkout sesuai solusi yang disepakati, dashboard produk/pesanan, dan integrasi WhatsApp.',
      premiumScope:'Sampai 300 produk awal, manajemen stok lebih lengkap, akun pelanggan, voucher/kupon, riwayat pembelian dan laporan lanjutan sesuai penawaran.',
      features:['5–12 halaman, 20–300 produk awal','Katalog, varian, kategori dan keranjang','Checkout dan pengelolaan harga','Dashboard pesanan dan status transaksi','Manajemen stok, promo/voucher','Akun pelanggan dan laporan penjualan sesuai varian','WhatsApp, SEO produk','Payment gateway/Scalev perlu verifikasi; biaya eksternal terpisah','3–4 putaran revisi'],
      includes:{cms:'✓',seo:'✓',wa:'✓',form:'✓',checkout:'✓',stock:'✓',booking:'—',analytics:'✓',custom:'Tinggi'}
    },
    {
      id:'booking', name:'Booking Villa / Hotel', group:'system', icon:'⌂', description:'Kelola unit, tanggal, harga kamar, pesanan dan pembayaran DP.',
      standard:6000000, premium:15000000, pages:'5–12 halaman', items:'1–20 unit', revisions:'3–4 putaran',
      standardScope:'Profil villa, galeri, 1 unit akomodasi, kalender, formulir tamu, dashboard status reservasi, dan WhatsApp.',
      premiumScope:'Sampai 20 unit, harga weekday/weekend dan musiman, pengaturan DP, riwayat, pencegahan double booking dan okupansi sederhana.',
      features:['5–12 halaman dan 1–20 unit akomodasi','Profil, galeri, fasilitas, lokasi','Kalender check-in/check-out dan harga berbeda','Form tamu serta pengaturan DP','Pilihan DP/lunas dengan gateway kompatibel','Dashboard, status dan riwayat reservasi','Pencegahan double booking dan okupansi sederhana (Premium)','WhatsApp dan 3–4 putaran revisi','OTA pihak ketiga memerlukan pekerjaan/biaya terpisah'],
      includes:{cms:'✓',seo:'✓',wa:'✓',form:'✓',checkout:'Opsional',stock:'—',booking:'✓',analytics:'Opsional',custom:'Tinggi'}
    },
    {
      id:'custom', name:'Website Custom + Dashboard', group:'system', icon:'⟡', description:'Portal pelanggan, login, database, dashboard serta proses bisnis spesifik.',
      standard:10000000, premium:null, pages:'Sesuai kebutuhan', items:'Sesuai lingkup', revisions:'Sesuai penawaran', tag:'Konsultasi terlebih dahulu',
      standardScope:'Mulai Rp10 juta. Dashboard sederhana Rp10–20 juta; aplikasi bisnis menengah Rp20–50 juta; sistem kompleks Rp50 juta ke atas. Wajib penawaran resmi.',
      premiumScope:'Tidak berlaku; harga dan tahapan ditetapkan dari ruang lingkup proyek.',
      features:['UI/UX custom dan database','Login, hak akses Owner/Admin/User','Manajemen pelanggan, data, inventori atau pemesanan','Grafik, laporan dan notifikasi','Integrasi API dan pembayaran bila diperlukan','Audit keamanan, testing, dokumentasi','Rp10–20 juta dashboard sederhana','Rp20–50 juta sistem menengah','Rp50 juta ke atas sistem kompleks'],
      includes:{cms:'✓',seo:'Opsional',wa:'Opsional',form:'Opsional',checkout:'Opsional',stock:'Opsional',booking:'Opsional',analytics:'Opsional',custom:'Sesuai lingkup'}
    }
  ],
  addons:[
    {id:'extra-design',name:'Desain custom tambahan',range:'Mulai Rp500.000',price:500000,icon:'✧'},
    {id:'upload-products',name:'Upload 50 produk tambahan',range:'Rp250.000–750.000',price:250000,icon:'▥'},
    {id:'chat',name:'Live chat',range:'Rp200.000–500.000',price:200000,icon:'▤'},
    {id:'blog',name:'Blog & CMS',range:'Rp500.000–1.500.000',price:500000,icon:'▣'},
    {id:'forms',name:'Formulir custom',range:'Rp300.000–1.000.000',price:300000,icon:'☷'},
    {id:'language',name:'Bahasa tambahan',range:'Rp500.000–2.000.000',price:500000,icon:'文'},
    {id:'seo',name:'SEO lanjutan',range:'Rp500.000–2.000.000',price:500000,icon:'↗'},
    {id:'ai',name:'AI Chatbot',range:'Berdasarkan setup & pemakaian',price:null,icon:'✦'},
    {id:'membership',name:'Membership / login',range:'Mulai Rp1.500.000',price:1500000,icon:'♙'},
    {id:'api',name:'Integrasi API custom',range:'Minta penawaran',price:null,icon:'⌁'},
    {id:'maintenance',name:'Maintenance',range:'Rp150.000–1.000.000/bulan',price:null,icon:'⟳'},
    {id:'extra-page',name:'Halaman tambahan',range:'Rp150.000–350.000/halaman',price:null,icon:'⊞'}
  ],
  templates:[
    {id:'service-preview',image:'webai-service-preview.webp',title:'Tampilan Layanan webAI',group:'landing',type:'Jasa Website',description:'Referensi tampilan layanan website design webAI pada perangkat desktop.'},
    {id:'sales-dashboard',image:'sales-dashboard.webp',title:'Dashboard Penjualan',group:'system',type:'Custom Dashboard',description:'Ringkasan penjualan, pelanggan, analitik, produk, dan pesanan.'},
    {id:'villa-booking',image:'villa-booking.webp',title:'Reservasi Villa & Hotel',group:'system',type:'Booking',description:'Kalender tanggal inap, pilihan kamar, dan ringkasan reservasi.'},
    {id:'online-store',image:'online-store.webp',title:'Toko Online & Checkout',group:'store',type:'Toko Online',description:'Katalog produk, keranjang belanja, dan checkout lintas perangkat.'},
    {id:'company-profile',image:'company-profile.webp',title:'Profil Perusahaan Industri',group:'landing',type:'Company Profile',description:'Website perusahaan dengan layanan, industri, fasilitas, dan kontak.'},
    {id:'product-catalog',image:'product-catalog.webp',title:'Katalog Produk Packaging',group:'store',type:'Katalog Produk',description:'Galeri produk kemasan dengan tata letak katalog yang rapi.'},
    {id:'catering-business',image:'catering-business.webp',title:'Catering & Kuliner',group:'landing',type:'Website UMKM',description:'Menu, paket layanan, galeri makanan, dan formulir permintaan.'},
    {id:'landing-umkm',image:'landing-umkm.webp',title:'Landing Page UMKM',group:'landing',type:'Landing Page',description:'Landing page bisnis yang bersih, responsif, dan mudah dihubungi.'},
    {id:'creative-agency',image:'creative-agency.webp',title:'Agency & Pemasaran Digital',group:'landing',type:'Company Profile',description:'Layanan agency, paket, bukti sosial, dan ajakan konsultasi.'},
    {id:'ai-builder',image:'ai-builder.webp',title:'Platform Website Berbantuan AI',group:'system',type:'Platform Digital',description:'Contoh platform pembuatan website dengan editor dan fitur AI.'}
  ],
  timeline:[
    {title:'Pilih Paket Website',desc:'Tentukan jenis dan kisaran anggaran.'},
    {title:'Isi Kebutuhan',desc:'Jelaskan tujuan, konten, dan fitur.'},
    {title:'Konsultasi & Penawaran',desc:'Owner memeriksa lalu memberi harga final.'},
    {title:'Pembayaran DP',desc:'Usulan 50% setelah menyetujui penawaran.'},
    {title:'Desain & Pembuatan',desc:'Pengerjaan sesuai lingkup yang disepakati.'},
    {title:'Tinjau & Revisi',desc:'Tinjau website sesuai kuota revisi.'},
    {title:'Pelunasan',desc:'Usulan 50% sebelum serah terima/publikasi.'},
    {title:'Website Online',desc:'Publikasi setelah disetujui dan siap teknis.'},
    {title:'Dukungan & Perpanjangan',desc:'Garansi bug dan opsi maintenance.'}
  ],
  faq:[
    ['Apakah harga sudah termasuk domain?','Belum otomatis. Domain tahun pertama dan biaya perpanjangan dicantumkan secara jelas dalam penawaran final.'],
    ['Apakah harga sudah termasuk hosting?','Belum otomatis. Hosting, kapasitas, dan periode layanan mengikuti penawaran yang disetujui.'],
    ['Apakah website bisa dibuka dari HP?','Ya. Desain responsif termasuk dalam semua kategori.'],
    ['Apakah bisa menggunakan domain yang sudah dimiliki?','Bisa jika pelanggan memberi akses konfigurasi yang diperlukan dan domain kompatibel dengan layanan hosting.'],
    ['Apakah pelanggan bisa mengubah website sendiri?','Bisa pada paket yang menyediakan CMS/dashboard. Pada paket lain, fitur pengelolaan konten mengikuti ruang lingkup.'],
    ['Apakah tersedia pembayaran DP?','Usulan skemanya 50% DP setelah penawaran disetujui dan 50% pelunasan sebelum serah terima; angka akhir ditetapkan Owner.'],
    ['Berapa lama proses pembuatan?','Waktu pengerjaan tercantum dalam penawaran berdasarkan kelengkapan materi, kompleksitas dan kapasitas pengerjaan.'],
    ['Berapa kali bisa revisi?','Landing Page 2; UMKM 2–3; Company Profile dan Katalog 3; Toko Online serta Booking 3–4; Custom sesuai penawaran.'],
    ['Apakah website mendapatkan SEO?','SEO dasar atau on-page termasuk sesuai paket. SEO lanjutan tersedia sebagai layanan tambahan; peringkat Google tidak dijamin.'],
    ['Apakah website bisa menerima pembayaran online?','Bisa pada jenis website yang mendukung checkout setelah kompatibilitas gateway diverifikasi dan biaya disepakati.'],
    ['Apakah bisa membuat toko online?','Ya. Ada paket Toko Online + Checkout dengan katalog, keranjang, dan pengelolaan pesanan.'],
    ['Apakah bisa membuat website booking villa?','Ya. Paket Booking Villa/Hotel mendukung alur reservasi sesuai varian. Integrasi OTA tidak otomatis termasuk.'],
    ['Apakah bisa menambah fitur setelah selesai?','Bisa melalui tambahan pekerjaan dan penawaran baru apabila berada di luar lingkup awal.'],
    ['Apakah website tetap aktif jika hosting tidak diperpanjang?','Website yang dihosting memerlukan layanan hosting aktif. Tanpa perpanjangan, website dapat menjadi tidak dapat diakses.'],
    ['Apakah source code bisa dimiliki pelanggan?','Hak akses/serah terima source code, template dan lisensi bergantung pada kontrak. Kepemilikan platform dan lisensi pihak ketiga mengikuti kontrak.'],
    ['Apakah tersedia pemeliharaan website?','Tersedia opsi maintenance terpisah, mulai Rp150.000/bulan sesuai tingkat layanan dan lingkup.'],
    ['Bagaimana proses pembatalan pesanan?','Ketentuan pembatalan/refund harus ditetapkan dan disetujui secara tertulis sebelum transaksi; tidak ada DP yang otomatis dinyatakan hangus tanpa persetujuan tertulis.'],
    ['Bagaimana keamanan data pelanggan?','Dibutuhkan HTTPS, kontrol akses dan kebijakan privasi saat sistem nyata dipasang. Formulir menyiapkan ringkasan di browser dan tidak mengirim atau menyimpan data pada server.']
  ],
  terms:[
    {title:'Harga & lingkup',description:'Harga berlaku sesuai item yang disepakati. Fitur di luar paket akan dihitung terpisah.'},
    {title:'Pembayaran',description:'Usulan awal DP 50% setelah penawaran diterima, pelunasan 50% sebelum serah terima atau publikasi. Owner dapat mengubahnya.'},
    {title:'Jadwal pengerjaan',description:'Durasi ditetapkan dalam penawaran berdasarkan tingkat kesulitan, materi siap pakai, dan kapasitas tim.'},
    {title:'Konten & materi',description:'Pelanggan menyediakan logo, foto, data usaha, dan legalitas. Penulisan atau produksi konten tambahan dapat dikenakan biaya.'},
    {title:'Revisi',description:'Revisi dibatasi sesuai paket. Perubahan lingkup dan fitur baru dihitung terpisah.'},
    {title:'Garansi bug',description:'Usulan garansi perbaikan bug implementasi 30 hari setelah serah terima untuk fitur yang disepakati; tidak termasuk fitur baru atau perubahan pihak ketiga.'},
    {title:'Domain & hosting',description:'Keikutsertaan tahun pertama: sesuai penawaran. Biaya perpanjangan dan vendor dijelaskan sebelum pembayaran.'},
    {title:'Kepemilikan',description:'Konten dan aset milik pelanggan tetap milik pelanggan. Source code, template, plugin dan platform mengikuti lisensi dan kontrak.'},
    {title:'Integrasi eksternal',description:'API, payment gateway, AI, logistik, OTA dan layanan lain perlu verifikasi kompatibilitas, persetujuan, serta biaya vendor jika berlaku.'},
    {title:'Pembatalan & refund',description:'Draf kebijakan perlu persetujuan Owner dan peninjauan hukum. Tidak ada ketentuan DP otomatis hangus tanpa perjanjian.'},
    {title:'Privasi & keamanan',description:'Situs produksi harus memiliki kebijakan privasi tentang formulir, cookies, pelacakan, penyimpanan dan perlindungan data.'},
    {title:'Maintenance',description:'Garansi bug berbeda dari maintenance berkelanjutan. Perpanjangan dan pemeliharaan hanya termasuk jika tercantum pada penawaran.'}
  ]
};
