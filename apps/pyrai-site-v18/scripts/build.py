from pathlib import Path
from html import escape
import json
import shutil

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ASSET = DIST / "assets"
BUSINESSES = [
    {
        "slug":"tortila","name":"Tortila Pyramid","kind":"Pangan & distribusi","accent":"#e99b36",
        "title":"Kulit Tortila, Pangsit & Dimsum untuk Usaha Kuliner",
        "description":"Informasi produk Tortila Pyramid untuk outlet kebab, reseller, grosir, dan pelanggan bisnis.",
        "lead":"Dari kebutuhan outlet kebab sampai distribusi grosir, temukan pilihan kulit yang sesuai untuk usaha Anda.",
        "intro":"Tortila Pyramid memproduksi dan mendistribusikan kulit tortila serta produk kulit pangan untuk kebutuhan usaha kuliner.",
        "offers":[("Kulit tortila","Pilihan besar, sedang, mini, dan catering."),("Kulit pangsit","Informasi produk untuk kebutuhan kuliner dan distribusi."),("Kulit dimsum","Pilihan kulit untuk pelaku usaha dimsum.")],
        "facts":[("Pelanggan","Outlet kebab, reseller, dan grosir"),("Pemesanan","Tanya kebutuhan dan ketentuan melalui tim"),("Produk","Tortila dan kulit pangan")],
        "faq":[("Produk apa saja yang tersedia?","Pilihan yang diinformasikan saat ini meliputi tortila besar, sedang, mini, catering, kulit pangsit, dan kulit dimsum."),("Bagaimana cara mengetahui harga dan minimum order?","Harga, minimum order, stok, dan ongkir perlu dikonfirmasi oleh tim sesuai wilayah dan kebutuhan pesanan."),("Apakah bisa menjadi reseller?","Landing page ini menyiapkan jalur informasi reseller. Ketentuan kemitraan perlu dikonfirmasi langsung kepada tim.")],
        "cta":"Tanyakan produk dan pemesanan","topic":"Tortila Pyramid"
    },
    {
        "slug":"villa","name":"Pyramid Villa","kind":"Akomodasi","accent":"#d66b50",
        "title":"Rencanakan Menginap di Pyramid Villa Batu",
        "description":"Informasi Pyramid Villa Batu, tipe villa, fasilitas, pilihan tanggal, dan jalur reservasi.",
        "lead":"Lihat informasi villa dan siapkan pilihan tipe serta tanggal sebelum menghubungi tim reservasi.",
        "intro":"Pyramid Villa Batu menyediakan halaman informasi untuk membantu calon tamu mengenal pilihan menginap dan melanjutkan ke proses reservasi.",
        "offers":[("Kenali tipe villa","Detail tipe, kapasitas, dan fasilitas akan ditampilkan setelah data resmi dimasukkan."),("Pilih tanggal","Ketersediaan harus terhubung ke kalender reservasi aktual."),("Lanjutkan reservasi","Kirim tipe villa dan tanggal pilihan ke kanal reservasi resmi.")],
        "facts":[("Lokasi","Batu; detail alamat dikonfirmasi Owner"),("Reservasi","Tipe dan tanggal menjadi konteks permintaan"),("Pembayaran","DP dan pelunasan menunggu konfigurasi reservasi/gateway")],
        "faq":[("Bagaimana mengecek ketersediaan?","Pilih tanggal pada kalender reservasi ketika integrasi kalender sudah aktif. Ketersediaan belum ditampilkan pada preview ini."),("Berapa harga menginap?","Harga mengikuti tipe dan tanggal, dan perlu dimasukkan dari data resmi Owner."),("Bagaimana pembayaran DP?","Persentase DP mengikuti pengaturan Owner setelah alur reservasi dan payment gateway diaktifkan.")],
        "cta":"Tanyakan reservasi","topic":"Pyramid Villa"
    },
    {
        "slug":"frozen","name":"Pyramid Frozen","kind":"Pangan beku","accent":"#5b9c88",
        "title":"Informasi Produk Pyramid Frozen",
        "description":"Kenali katalog, cara pemesanan, dan informasi produk Pyramid Frozen.",
        "lead":"Temukan informasi produk frozen dan jalur pemesanan sesuai ketersediaan katalog.",
        "intro":"Halaman Pyramid Frozen disiapkan sebagai pusat informasi produk, kategori, dan pemesanan. Rincian katalog, harga, stok, dan pengiriman akan mengikuti data resmi usaha.",
        "offers":[("Katalog produk","Kategori dan detail produk ditampilkan dari katalog resmi."),("Informasi penyimpanan","Petunjuk disampaikan sesuai spesifikasi produk."),("Pemesanan","Checkout diaktifkan setelah katalog, stok, dan pengiriman siap.")],
        "facts":[("Katalog","Menunggu data resmi produk"),("Stok dan harga","Harus mengikuti sistem sumber usaha"),("Pemesanan","Kanal resmi dikonfigurasi sebelum publikasi")],
        "faq":[("Produk frozen apa yang dijual?","Daftar produk belum dimasukkan ke preview; Owner perlu menyediakan katalog resmi."),("Apakah bisa langsung membayar?","Checkout belum diaktifkan. Pembayaran baru ditampilkan setelah harga, stok, ongkir, dan gateway siap."),("Di wilayah mana produk dikirim?","Area pengiriman akan ditampilkan berdasarkan jangkauan operasional resmi.")],
        "cta":"Tanyakan produk frozen","topic":"Pyramid Frozen"
    },
    {
        "slug":"rental","name":"Website Design Service","kind":"Jasa pembuatan website","accent":"#7057d9",
        "title":"Website Profesional untuk Bisnis Anda",
        "description":"Layanan pembuatan landing page, website UMKM, company profile, katalog produk, toko online, booking villa, dan website custom.",
        "lead":"Pilih jenis website dan paket yang sesuai. Lihat fasilitas, bandingkan harga, lalu siapkan permintaan penawaran sesuai kebutuhan bisnis Anda.",
        "intro":"Website Design Service membantu usaha memilih lingkup pembuatan website secara jelas, dari halaman promosi hingga toko online, booking, dan dashboard khusus.",
        "offers":[("Landing page & promosi","Halaman promosi responsif dengan tombol WhatsApp dan formulir sesuai paket."),("Website usaha & katalog","Company profile atau katalog produk yang disusun sesuai kebutuhan bisnis."),("Toko, booking & website custom","Sistem transaksi, reservasi, atau dashboard dibahas berdasarkan ruang lingkup dan integrasi yang disepakati.")],
        "facts":[("Jenis layanan","Promosi, profil usaha, katalog, toko, booking, dan custom"),("Harga awal","Mulai Rp750.000 untuk pembuatan website"),("Penawaran","Domain, hosting, gateway, integrasi, dan maintenance dirinci sesuai kebutuhan")],
        "faq":[("Website apa saja yang bisa dipesan?","Landing page, website UMKM, company profile, katalog produk, toko online, booking villa/hotel, dan website custom."),("Apakah harga sudah termasuk domain dan hosting?","Biaya domain, hosting, gateway, integrasi, serta layanan pihak ketiga mengikuti rincian penawaran."),("Apakah formulir ini langsung mengirim pesanan?","Pada Preview, formulir hanya membuat ringkasan di browser dan belum mengirim data ke Owner atau memproses pembayaran.")],
        "cta":"Lihat paket website","topic":"Website Design Service"
    },
    {
        "slug":"commerce","name":"Pyramid Product Commerce","kind":"Katalog & transaksi","accent":"#7c66bc",
        "title":"Produk Digital dan Fisik dari Pyramid",
        "description":"Jelajahi katalog produk Pyramid dan lanjutkan ke checkout bila transaksi tersedia.",
        "lead":"Satu tempat untuk menjelajahi produk digital maupun fisik dari usaha Pyramid.",
        "intro":"Pyramid Product Commerce dirancang sebagai pusat katalog dan transaksi. Setiap produk harus memiliki informasi, harga, ketersediaan, metode pemenuhan, dan aturan yang jelas.",
        "offers":[("Katalog terkurasi","Produk dikelompokkan berdasarkan kategori dan jenis."),("Detail yang transparan","Informasi, harga, stok, pengiriman, atau akses digital mengikuti data resmi."),("Checkout terhubung","Pesanan dan pembayaran dicatat hingga konfirmasi dan pemenuhan.")],
        "facts":[("Produk","Digital dan fisik sesuai katalog"),("Transaksi","Checkout menunggu integrasi merchant"),("Pemenuhan","Pengiriman fisik atau akses digital sesuai produk")],
        "faq":[("Produk apa yang tersedia?","Katalog belum diisi pada preview ini. Produk akan muncul setelah data Owner dimasukkan."),("Bagaimana pembayaran dilakukan?","Checkout akan memakai payment gateway yang disetujui untuk merchant usaha terkait."),("Bagaimana saya menerima produk?","Metode pengiriman atau akses digital ditampilkan pada detail produk dan invoice.")],
        "cta":"Jelajahi katalog","topic":"Pyramid Product Commerce"
    },
    {
        "slug":"ef","name":"EF Bimbel","kind":"Pendidikan","accent":"#4caa9a",
        "title":"Belajar Lebih Terarah bersama EF Bimbel",
        "description":"Informasi EF Bimbel untuk siswa dan orang tua: AI Tutor, latihan, tryout, dan perkembangan belajar.",
        "lead":"Dukung proses belajar dengan tutor AI, latihan, tryout, dan ringkasan perkembangan siswa.",
        "intro":"EF Bimbel adalah layanan belajar untuk siswa dan orang tua. Sistem yang dikembangkan mencakup AI Tutor, bank latihan, tryout online, dan dashboard perkembangan.",
        "offers":[("AI Tutor","Membantu siswa memahami soal dan langkah pengerjaan."),("Latihan dan tryout","Bank latihan terpisah dari tryout dengan hasil belajar."),("Perkembangan siswa","Dashboard membantu siswa dan orang tua melihat kemajuan.")],
        "facts":[("Pengguna","Siswa dan orang tua/wali"),("Belajar","AI Tutor, latihan, dan tryout"),("Akses","Pendaftaran dan login mengarah ke aplikasi EF")],
        "faq":[("Untuk jenjang apa EF Bimbel?","Materi dan paket mengikuti jenjang yang tersedia pada aplikasi EF Bimbel."),("Apakah AI Tutor memberi jawaban saja?","Tujuan AI Tutor adalah membantu siswa memahami soal dan pembahasannya."),("Bagaimana mulai belajar?","Pendaftaran, paket, dan akses belajar harus mengikuti konfigurasi layanan yang aktif.")],
        "cta":"Lihat informasi belajar","topic":"EF Bimbel"
    },
    {
        "slug":"webai","name":"webAI","kind":"Platform AI","accent":"#4472c4",
        "title":"Buat website dan produk digital dengan bantuan AI",
        "description":"webAI membantu UMKM, pebisnis, kreator, dan perusahaan membuat website, ebook, flipbook, konten, serta mengelola proyek digital.",
        "lead":"Cukup tulis ide dengan bahasa sehari-hari. webAI membantu Anda memulai website, landing page, flipbook, dan konten—lalu lanjutkan mengeditnya di satu workspace.",
        "intro":"Website, Engine, Business with AI. webAI menyatukan alat pembuatan website dan produk digital berbantuan AI, workspace proyek, serta pilihan langganan yang dapat dibayar melalui Scalev.",
        "offers":[("Website dengan AI","Tulis kebutuhan dengan bahasa sehari-hari untuk memulai website atau landing page, lalu sesuaikan hasilnya."),("Ebook & flipbook","Susun materi menjadi ebook dan flipbook digital melalui AI Flipbook Generator."),("Produk untuk dijual","Siapkan produk digital maupun fisik untuk alur usaha dan penjualan Anda."),("Workspace proyek","Kelola proyek website, flipbook, dan konten bersama fasilitas yang tersedia di paket."),("Langganan melalui Scalev","Pilih paket Pro atau Pro Plus dan selesaikan pembayaran langganan melalui checkout Scalev.")],
        "facts":[("Untuk siapa","UMKM, pebisnis, kreator, dan perusahaan"),("Pembuatan","Website, landing page, ebook, flipbook, konten, dan gambar AI sesuai kuota"),("Paket","Pro mulai Rp99.000; Pro Plus mulai Rp199.000 per bulan")],
        "faq":[("Apa yang bisa dibuat dengan webAI?","webAI menyediakan AI Website Generator, AI Flipbook Generator, AI Content Studio, AI Image Generator sesuai kuota, template sesuai paket, serta pengelolaan proyek."),("Apakah saya harus bisa coding?","Anda dapat memulai dengan menulis kebutuhan menggunakan bahasa sehari-hari, lalu mengedit hasilnya sesuai kebutuhan."),("Apakah webAI cocok untuk usaha saya?","webAI ditujukan bagi UMKM, pebisnis, kreator, dan perusahaan yang ingin membuat atau mengelola aset digital."),("Bagaimana pembayaran langganan?","Pilih paket Pro atau Pro Plus dan periode langganan, lalu checkout melalui Scalev. Nominal pembayaran mengikuti harga yang ditampilkan pada produk."),("Setelah pembayaran, bagaimana mendapatkan akses?","Halaman produk Scalev menyatakan akses atau instruksi akses dikirim setelah pembayaran berhasil. Pastikan email checkout dapat dibuka untuk menerima instruksi.")],
        "cta":"Lihat paket langganan","topic":"webAI"
    },
]

def business_url(slug):
    if slug == "villa":
        return "https://pyramidvilla.pyrai.net/"
    if slug == "tortila":
        return "https://tortilapyramid.pyrai.net/"
    if slug == "webai":
        return "https://pyrai.net/webai/"
    if slug == "rental":
        return "https://buatwebsite.pyrai.net/"
    return f"https://{slug}.pyrai.net/"

def base_head(title, description, canonical, accent="#193d51", robots="noindex,nofollow"):
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="{accent}">
<meta name="robots" content="{escape(robots, quote=True)}">
<title>{escape(title)}</title>
<meta name="description" content="{escape(description)}">
<link rel="canonical" href="{escape(canonical, quote=True)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="{escape(title)}">
<meta property="og:description" content="{escape(description)}">
<meta property="og:url" content="{escape(canonical, quote=True)}">
<link rel="stylesheet" href="/assets/site.css">
<script defer src="/assets/settings-defaults.js"></script>
<script defer src="/assets/site.js"></script>
</head>"""

def header(active=""):
    return """<a class="skip-link" href="#konten">Lewati ke konten</a>
<header class="site-header">
  <a class="brand" href="/" aria-label="Pyramid Group, halaman utama">
    <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
    <span><strong>PYRAMID</strong><small>GROUP</small></span>
  </a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
  <nav class="site-nav" id="site-nav" aria-label="Navigasi utama">
    <a href="/#usaha">Usaha</a><a href="/aplikasi/">Aplikasi</a><a href="/#tentang">Tentang</a><a href="/#kontak">Kontak</a>
    <a class="nav-cta" href="/#usaha">Jelajahi usaha <span aria-hidden="true">↗</span></a>
  </nav>
</header>"""

def footer():
    return """<footer class="site-footer">
  <div class="footer-top"><a class="brand brand-light" href="/"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>PYRAMID</strong><small>GROUP</small></span></a>
  <p>Satu kelompok usaha, beragam layanan dan produk.</p></div>
  <div class="footer-bottom"><span>© 2026 Pyramid Group</span><a href="/#kontak">Informasi kontak</a><span class="preview-label">Pratinjau — belum dipublikasikan</span></div>
</footer>"""

def card(b):
    action = "Buka Website Design Service" if b["slug"] == "rental" else "Jelajahi " + b["name"]
    target = business_url(b["slug"]) if b["slug"] == "rental" else f"/{b['slug']}/"
    return f"""<article class="business-card" style="--accent:{b['accent']}">
      <div class="card-top"><span class="business-icon" aria-hidden="true">{icon_for(b['slug'])}</span><span class="eyebrow">{escape(b['kind'])}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
      <h3>{escape(b['name'])}</h3><p>{escape(b['lead'])}</p>
      <a class="text-link" href="{escape(target, quote=True)}">{escape(action)}<span aria-hidden="true"> →</span></a>
    </article>"""

def icon_for(slug):
    glyph={"tortila":"✳","villa":"⌂","frozen":"❄","rental":"↗","commerce":"◇","ef":"✦","webai":"✳"}[slug]
    return f"<span>{glyph}</span>"

def home():
    title="Pyramid Group — Ekosistem Usaha dan Layanan"
    description="Kenali usaha Pyramid Group: pangan dan distribusi, akomodasi, jasa pembuatan website, commerce, pendidikan, dan platform digital."
    cards="".join(card(b) for b in BUSINESSES) + """<article class="business-card" style="--accent:#0d8b68"><div class="card-top"><span class="business-icon" aria-hidden="true"><span>☪</span></span><span class="eyebrow">Aplikasi ibadah</span><span class="card-arrow" aria-hidden="true">↗</span></div><h3>AKU MUSLIM</h3><p>Sahabat ibadah setiap hari: salat, Al-Qur\u0027an, kiblat, dan tracker ibadah. Lihat pratinjau aplikasinya.</p><a class="text-link" href="/aku-muslim/">Jelajahi AKU MUSLIM<span aria-hidden="true"> →</span></a></article>"""
    adsense_tags = """<meta name="google-adsense-account" content="ca-pub-1087085205614172" />
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1087085205614172" crossorigin="anonymous"></script>"""
    homepage_head = base_head(title,description,"https://pyrai.net/", robots="index,follow").replace("</head>", adsense_tags + "\n</head>")
    return f"""{homepage_head}
<body class="home-page" data-site-id="home">
{header()}
<main id="konten">
  <section class="hero home-hero">
    <div class="hero-copy">
      <p class="eyebrow eyebrow-accent"><span class="eyebrow-dot"></span> Pyramid Group · Indonesia</p>
      <h1 data-setting="title">Satu ekosistem.<br><em>Banyak cara tumbuh.</em></h1>
      <p class="hero-lead" data-setting="lead">Temukan usaha, produk, dan layanan Pyramid Group—dari pangan hingga pendidikan dan teknologi digital.</p>
      <div class="hero-actions"><a class="button button-primary" href="#usaha" data-setting="ctaLabel">Jelajahi usaha <span aria-hidden="true">↓</span></a><a class="button button-quiet" href="#tentang">Tentang Pyramid Group</a></div>
      <p class="hero-note"><span class="live-dot"></span> Pilih bidang yang sesuai dengan kebutuhan Anda</p>
    </div>
    <div class="hero-art video-frame" aria-label="Video hero ekosistem Pyramid Group">
      <video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="/assets/hero-pyramid.jpg" data-setting="video"><source src="/assets/hero-pyramid.mp4" type="video/mp4"></video>
      <div class="video-shade"></div>
      <div class="art-caption"><span class="art-caption-mark">P</span><span><strong>PYRAMID GROUP</strong><small>Beragam usaha · satu ekosistem</small></span></div>
      <div class="art-columns"><div class="art-column c-one"><span>PANGAN</span></div><div class="art-column c-two"><span>LAYANAN</span></div><div class="art-column c-three"><span>DIGITAL</span></div></div>
      <div class="art-base"></div>
      <div class="art-small-card"><span>01 — 08</span><strong>Temukan layanan yang Anda butuhkan</strong><span class="small-arrow">↗</span></div>
    </div>
  </section>

  <section class="trust-strip" aria-label="Bidang usaha"><span>Ragam bidang</span><b>Pangan & distribusi</b><i></i><b>Akomodasi & desain website</b><i></i><b>Commerce</b><i></i><b>Pendidikan & teknologi</b></section>

  <section class="section businesses-section" id="usaha">
    <div class="section-heading"><div><p class="eyebrow">Jelajahi Pyramid Group</p><h2>Usaha untuk kebutuhan yang berbeda.</h2></div><p class="section-intro">Pilih usaha untuk melihat informasi, pilihan produk atau layanan, dan langkah berikutnya.</p></div>
    <div class="business-grid">{cards}</div>
  </section>

  <section class="about-section" id="tentang">
    <div class="about-decoration" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="about-content"><p class="eyebrow eyebrow-light">Tentang kami</p><h2>Menghubungkan usaha, pelanggan, dan peluang.</h2><p>Pyramid Group menaungi usaha dengan kebutuhan dan pelanggan yang berbeda. Portal ini membantu Anda menemukan halaman resmi tiap usaha serta informasi yang relevan.</p><a class="button button-outline" href="#usaha">Lihat semua usaha <span aria-hidden="true">→</span></a></div>
    <div class="about-aside"><span class="big-asterisk" aria-hidden="true">✳</span><p>Temukan informasi yang tepat, lalu lanjutkan melalui jalur resmi masing-masing usaha.</p></div>
  </section>

  <section class="section contact-section" id="kontak">
    <div class="contact-panel"><div><p class="eyebrow">Butuh bantuan memilih?</p><h2>Mulai dari kebutuhan Anda.</h2><p>Pilih salah satu usaha di atas untuk membuka informasi dan kanal kontak yang sesuai.</p></div><a class="button button-primary" href="#usaha">Pilih usaha <span aria-hidden="true">↗</span></a></div>
    <p class="setup-note"><span class="setup-icon">i</span> Kanal kontak resmi, detail usaha, dan transaksi akan diaktifkan setelah dikonfigurasi oleh Owner.</p>
  </section>
</main>
{footer()}
<div class="toast" id="preview-toast" role="status" aria-live="polite"></div>
</body></html>"""

def business_page(b):
    if b["slug"] == "webai":
        return webai_page(b)
    title=f"{b['name']} | {b['title']}"
    canonical=business_url(b["slug"])
    offers="".join(f"""<article class="offer-card"><span class="offer-number">{i:02d}</span><h3>{escape(name)}</h3><p>{escape(desc)}</p></article>""" for i,(name,desc) in enumerate(b["offers"],1))
    facts="".join(f"<div><dt>{escape(k)}</dt><dd>{escape(v)}</dd></div>" for k,v in b["facts"])
    faq="".join(f"<details><summary>{escape(q)}<span>+</span></summary><p>{escape(a)}</p></details>" for q,a in b["faq"])
    ld=json.dumps({"@context":"https://schema.org","@type":"Organization","name":b["name"],"url":canonical,"parentOrganization":{"@type":"Organization","name":"Pyramid Group","url":"https://pyrai.net/"}},ensure_ascii=False).replace("</","<\\/")
    return f"""{base_head(title,b['description'],canonical,b['accent'])}
<body class="business-page" data-site-id="{b['slug']}" style="--accent:{b['accent']}">
{header()}
<main id="konten">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Pyramid Group</a><span aria-hidden="true">/</span><span>{escape(b['name'])}</span></nav>
  <section class="hero business-hero">
    <div class="hero-copy"><p class="eyebrow eyebrow-accent"><span class="eyebrow-dot"></span>{escape(b['kind'])} <span class="eyebrow-sep">·</span> Pyramid Group</p>
    <h1 data-setting="title">{escape(b['title'])}</h1><p class="hero-lead" data-setting="lead">{escape(b['lead'])}</p>
    <div class="hero-actions"><a class="button button-primary" href="#informasi" data-setting="ctaLabel">{escape(b['cta'])} <span aria-hidden="true">↓</span></a><a class="button button-quiet" href="#kontak" data-contact="{escape(b['topic'],quote=True)}">Hubungi tim <span aria-hidden="true">↗</span></a></div>
    <p class="hero-note"><span class="setup-icon">i</span> Informasi kontak dan transaksi mengikuti konfigurasi resmi tiap usaha.</p></div>
    <div class="business-visual video-frame"><video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="/assets/hero-pyramid.jpg" data-setting="video"><source src="/assets/hero-pyramid.mp4" type="video/mp4"></video><div class="video-shade"></div><div class="video-label"><span>PYRAMID GROUP</span><strong>{escape(b['name'])}</strong><small>{escape(b['kind'])}</small></div><div class="video-footer"><span>USAHA PYRAMID GROUP</span><span>↗</span></div></div>
  </section>

  <section class="section detail-intro" id="informasi"><div class="section-heading"><div><p class="eyebrow">Mengenal usaha</p><h2>{escape(b['name'])}, informasi yang Anda perlukan.</h2></div><p class="section-intro">{escape(b['intro'])}</p></div>
    <dl class="facts-grid">{facts}</dl>
  </section>

  <section class="offers-section"><div class="section-heading"><div><p class="eyebrow">Informasi utama</p><h2>Kenali pilihan dan langkah berikutnya.</h2></div><p class="section-intro">Detail akhir akan mengikuti katalog, harga, stok, jadwal, atau paket resmi usaha.</p></div><div class="offer-grid">{offers}</div></section>

  <section class="section faq-section"><div class="section-heading"><div><p class="eyebrow">Pertanyaan umum</p><h2>Yang sering ingin diketahui.</h2></div><p class="section-intro">Jawaban ini membantu Anda memahami informasi yang perlu dikonfirmasi sebelum memesan.</p></div><div class="faq-list">{faq}</div></section>

  <section class="section contact-section"><div class="contact-panel"><div><p class="eyebrow">Langkah berikutnya</p><h2>Perlu informasi lebih lanjut?</h2><p>Hubungi tim {escape(b['name'])} melalui kanal resmi yang telah dikonfigurasi.</p></div><a class="button button-primary" href="#" data-contact="{escape(b['topic'],quote=True)}">Hubungi via WhatsApp <span aria-hidden="true">↗</span></a></div><p class="setup-note"><span class="setup-icon">i</span> Untuk transaksi, harga dan ketersediaan harus bersumber dari sistem resmi sebelum checkout diaktifkan.</p></section>
</main>
{footer()}
<div class="toast" id="preview-toast" role="status" aria-live="polite"></div>
<script type="application/ld+json">{ld}</script>
</body></html>"""

def rupiah(amount):
    return "Rp " + f"{amount:,}".replace(",", ".")

def webai_page(b):
    title="Langganan webAI | Buat Website dan Produk Digital dengan AI"
    canonical=business_url("webai")
    ld=json.dumps({"@context":"https://schema.org","@type":"SoftwareApplication","name":"webAI","applicationCategory":"BusinessApplication","operatingSystem":"Web","url":canonical,"description":b["description"],"offers":{"@type":"AggregateOffer","priceCurrency":"IDR","lowPrice":"99000","highPrice":"1910400","offerCount":"8"}},ensure_ascii=False).replace("</","<\\/")
    plans=[
      {"name":"Pro","monthly":99000,"offers":[
        ("1 bulan",99000,0,"https://pyramid.myscalev.com/p/paket-pro-1-bulan"),
        ("3 bulan",282150,20,"https://pyramid.myscalev.com/p/paket-pro-3-bulan"),
        ("6 bulan",534600,30,"https://pyramid.myscalev.com/p/paket-pro-6-bulan"),
        ("12 bulan",950400,50,"https://pyramid.myscalev.com/p/paket-pro-1-bulan-frxu")
      ]},
      {"name":"Pro Plus","monthly":199000,"offers":[
        ("1 bulan",199000,0,"https://pyramid.myscalev.com/p/paket-pro-plus-1-bulan"),
        ("3 bulan",567150,5,"https://pyramid.myscalev.com/p/paket-pro-plus-3-bulan"),
        ("6 bulan",1074600,10,"https://pyramid.myscalev.com/p/paket-pro-plus-6-bulan"),
        ("12 bulan",1910400,20,"https://pyramid.myscalev.com/p/paket-pro-plus-12-bulan")
      ]}
    ]
    plan_cards=[]
    for plan in plans:
      offers=[]
      for term,total,discount,url in plan["offers"]:
        months=int(term.split()[0]); per_month=total//months
        offers.append(f'''<article class="webai-price-card">
          <div class="webai-price-top"><h4>{term}</h4><span class="webai-term-tag">{months} bulan akses</span></div>
          <p class="webai-price-total">{rupiah(total)}</p>
          <p class="webai-price-month">Setara {rupiah(per_month)} / bulan</p>
          <a class="button button-primary webai-buy" href="{url}" target="_blank" rel="noopener noreferrer">Pilih {plan['name']} {term}<span aria-hidden="true">↗</span></a>
        </article>''')
      plan_cards.append(f'''<article class="webai-plan"><div class="webai-plan-head"><div><p class="eyebrow">Langganan webAI</p><h3>Paket {plan['name']}</h3></div><p>Mulai {rupiah(plan['monthly'])}<small> / bulan</small></p></div><div class="webai-price-grid">{"".join(offers)}</div><p class="webai-plan-note">Pembayaran satu kali sesuai periode paket. Fitur dan kuota mengikuti ketentuan produk.</p></article>''')
    feature_cards="".join(f'''<article class="webai-feature"><span>{i:02d}</span><h3>{escape(name)}</h3><p>{escape(desc)}</p></article>''' for i,(name,desc) in enumerate(b["offers"],1))
    faq="".join(f"<details><summary>{escape(q)}<span>+</span></summary><p>{escape(a)}</p></details>" for q,a in b["faq"])
    page= f"""{base_head(title,b['description'],canonical,b['accent'],"index,follow")}
<body class="business-page webai-page" data-site-id="webai" style="--accent:{b['accent']}">
{header().replace('href="/#usaha"','href="#fitur"').replace('href="/#tentang"','href="#cara-kerja"').replace('href="/#kontak"','href="#faq"').replace('Jelajahi usaha','Pilih paket').replace('class="nav-cta" href="#fitur"','class="nav-cta" href="#paket"')}
<main id="konten">
  <nav class="crumb" aria-label="Breadcrumb"><a href="/">Pyramid Group</a><span aria-hidden="true">/</span><span>webAI</span></nav>
  <section class="hero business-hero webai-hero">
    <div class="hero-copy"><p class="eyebrow eyebrow-accent"><span class="eyebrow-dot"></span>Website · Engine · Business with AI</p>
    <h1>{escape(b['title'])}</h1><p class="hero-lead">{escape(b['lead'])}</p>
    <div class="hero-actions"><a class="button button-primary" href="#paket">Pilih paket webAI <span aria-hidden="true">↓</span></a><a class="button button-quiet" href="#fitur">Jelajahi fitur</a></div>
    <p class="hero-note"><span class="live-dot"></span> Mulai dari prompt sederhana · Paket mulai Rp99.000</p></div>
    <div class="business-visual video-frame webai-visual"><video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="/assets/hero-pyramid.jpg"><source src="/assets/hero-pyramid.mp4" type="video/mp4"></video><div class="video-shade"></div><div class="webai-orbit"><span>AI</span><i>WEB</i><b>IDE → WEBSITE → PRODUK DIGITAL</b></div><div class="video-footer"><span>WEBSITE · FLIPBOOK · CONTENT</span><span>webAI ↗</span></div></div>
  </section>
  <section class="webai-proof"><span>Prompt dengan bahasa sehari-hari</span><i></i><span>Mulai website &amp; produk digital</span><i></i><span>Kelola proyek dalam satu workspace</span></section>
  <section class="webai-prompt"><div><p class="eyebrow eyebrow-light">Ide Anda adalah langkah pertama</p><h2>Tulis prompt sederhana. Bangun sesuatu yang bisa Anda kembangkan.</h2><p>Mulai dari kebutuhan usaha, dapatkan rancangan awal, lalu sesuaikan tampilan dan isi dengan tujuan Anda.</p></div><a class="button" href="#paket">Coba webAI <span aria-hidden="true">↗</span></a></section>
  <section class="section webai-features" id="fitur"><div class="section-heading"><div><p class="eyebrow">Satu platform untuk alur digital</p><h2>Dari website sampai produk yang siap ditawarkan.</h2></div><p class="section-intro">Gunakan alat yang sesuai kebutuhan. Fasilitas, akses template, dan kuota AI mengikuti paket yang dipilih.</p></div><div class="webai-feature-grid">{feature_cards}</div>
    <div class="webai-capabilities"><span>AI Website Generator</span><span>AI Flipbook Generator</span><span>AI Content Studio</span><span>AI Image Generator sesuai kuota</span><span>Template sesuai paket</span><span>Workspace proyek</span><span>Persiapan produk digital &amp; fisik</span><span>Checkout langganan via Scalev</span></div>
  </section>
  <section class="section webai-audience"><div class="section-heading"><div><p class="eyebrow">Dibuat untuk berbagai jenis usaha</p><h2>Mulai dari kebutuhan Anda hari ini.</h2></div><p class="section-intro">webAI dapat membantu Anda menyiapkan kehadiran digital, menyusun materi, dan mengelola proyek dalam satu tempat.</p></div><div class="webai-audience-grid"><article><span>01</span><h3>UMKM</h3><p>Kenalkan usaha dan produk lewat website atau landing page.</p></article><article><span>02</span><h3>Pebisnis</h3><p>Bangun aset digital dan siapkan produk untuk ditawarkan.</p></article><article><span>03</span><h3>Kreator</h3><p>Susun ebook, flipbook, serta konten digital.</p></article><article><span>04</span><h3>Perusahaan</h3><p>Kelola proyek website dan materi digital sesuai alur tim.</p></article></div></section>
  <section class="section webai-pricing" id="paket"><div class="section-heading"><div><p class="eyebrow">Pilih akses yang sesuai</p><h2>Satu ide bisa jadi awal bisnis digital Anda.</h2></div><p class="section-intro">Pilih paket Pro atau Pro Plus dan masa langganan. Nominal adalah harga jual yang tampil pada halaman checkout Scalev; label persentase diskon Scalev tidak digunakan di halaman ini.</p></div><div class="webai-plans">{"".join(plan_cards)}</div><p class="webai-secure-note"><span>✓</span> Checkout melalui Scalev · Akses atau instruksi akses dikirim setelah pembayaran berhasil.</p></section>
  <section class="section webai-steps" id="cara-kerja"><div class="section-heading"><div><p class="eyebrow">Mulai dengan mudah</p><h2>Tiga langkah menuju workspace webAI.</h2></div></div><div class="webai-step-grid"><article><span>01</span><h3>Pilih paket</h3><p>Pilih Pro atau Pro Plus dan periode yang sesuai kebutuhan.</p></article><article><span>02</span><h3>Selesaikan pembayaran</h3><p>Checkout paket diproses pada halaman resmi Scalev.</p></article><article><span>03</span><h3>Mulai berkarya</h3><p>Ikuti instruksi akses yang dikirim setelah pembayaran berhasil.</p></article></div></section>
  <section class="section faq-section" id="faq"><div class="section-heading"><div><p class="eyebrow">Pertanyaan umum</p><h2>Siap mulai? Ini yang perlu Anda tahu.</h2></div></div><div class="faq-list">{faq}</div><div class="webai-last-cta"><div><p class="eyebrow eyebrow-light">Pilih langkah pertama Anda</p><h2>Bangun sesuatu yang bisa Anda tunjukkan, bagikan, dan jual.</h2><p>Paket webAI mulai Rp99.000. Pilih durasi, lalu lanjutkan ke checkout Scalev.</p></div><a class="button button-primary" href="#paket">Lihat semua paket <span aria-hidden="true">↑</span></a></div></section>
</main>
<footer class="site-footer"><div class="footer-top"><a class="brand brand-light" href="/"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>PYRAMID</strong><small>GROUP</small></span></a><p>webAI — Website, engine, business with AI.</p></div><div class="footer-bottom"><span>© 2026 Pyramid Group</span><a href="#paket">Paket langganan webAI</a></div></footer>
<div class="toast" id="preview-toast" role="status" aria-live="polite"></div>
<script type="application/ld+json">{ld}</script>
</body></html>"""
    return page

def tortila_page(b):
    title=f"Tortila Pyramid | {b['title']}"
    canonical=business_url(b["slug"])
    ld=json.dumps({"@context":"https://schema.org","@type":"Organization","name":"Tortila Pyramid","url":canonical,"parentOrganization":{"@type":"Organization","name":"Pyramid Group","url":"https://pyrai.net/"}},ensure_ascii=False).replace("</","<\\/")
    return f"""{base_head(title,b['description'],canonical,b['accent'])}
<body class="business-page tortila-page" data-site-id="tortila" style="--accent:{b['accent']}">
<a class="skip-link" href="#konten">Lewati ke konten</a>
<header class="site-header tortila-header">
  <a class="brand" href="https://pyrai.net/" aria-label="Pyramid Group">
    <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
    <span><strong>PYRAMID</strong><small>TORTILA</small></span>
  </a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
  <nav class="site-nav" id="site-nav" aria-label="Navigasi Tortila Pyramid">
    <a href="#produk">Produk</a><a href="#keunggulan">Tentang</a><a href="#distribusi">Distribusi</a><a href="#faq">FAQ</a>
    <a class="nav-cta" href="#kontak" data-contact="Tortila Pyramid">Tanya produk <span aria-hidden="true">↗</span></a>
  </nav>
</header>
<main id="konten">
  <section class="hero business-hero tortila-hero hero-full-bleed">
    <div class="hero-copy"><p class="eyebrow eyebrow-accent"><span class="eyebrow-dot"></span>Pangan &amp; distribusi <span class="eyebrow-sep">·</span> Pyramid Group</p>
    <h1 data-setting="title">Kulit Tortila untuk Usaha Kuliner</h1><p class="hero-lead" data-setting="lead">Pilihan kulit tortila dan kulit pangan untuk outlet kebab, reseller, grosir, dan usaha kuliner.</p>
    <div class="hero-actions"><a class="button button-primary" href="#produk" data-setting="ctaLabel">Lihat pilihan produk <span aria-hidden="true">↓</span></a><a class="button button-quiet" href="#kontak" data-contact="Tortila Pyramid">Hubungi tim <span aria-hidden="true">↗</span></a></div>
    <p class="hero-note"><span class="setup-icon">i</span> Harga, minimum order, stok, dan pengiriman dikonfirmasi oleh tim Tortila Pyramid.</p></div>
    <div class="business-visual video-frame"><video class="hero-video" autoplay muted loop playsinline preload="metadata" poster="/assets/hero-pyramid.jpg" data-setting="video"><source src="/assets/hero-pyramid.mp4" type="video/mp4"></video><div class="video-shade"></div><div class="video-label"><span data-tortila="tagline">TORTILA PYRAMID</span><strong>Kulit pangan untuk usaha</strong><small>Produk · Produksi · Distribusi</small></div><div class="video-footer"><span>PYRAMID GROUP</span><span>↗</span></div></div>
  </section>

  <section class="trust-strip tortila-trust" aria-label="Kategori produk"><span>Untuk kebutuhan</span><b>Outlet kebab</b><i></i><b>Reseller &amp; grosir</b><i></i><b>Katering</b><i></i><b>Usaha dimsum</b></section>

  <section class="section tortila-intro" id="keunggulan"><div class="section-heading"><div><p class="eyebrow">Tentang Tortila Pyramid</p><h2>Produk kulit pangan untuk membantu usaha kuliner melayani pelanggan.</h2></div><p class="section-intro" data-tortila="about">Tortila Pyramid memproduksi dan mendistribusikan kulit tortila serta pilihan kulit pangan untuk kebutuhan usaha kuliner.</p></div>
    <dl class="facts-grid"><div><dt>Ragam pilihan</dt><dd data-tortila="description">Tortila dalam beberapa ukuran, kulit pangsit, dan kulit dimsum.</dd></div><div><dt>Model pelanggan</dt><dd>Outlet kebab, reseller, grosir, katering, dan usaha kuliner.</dd></div><div><dt>Informasi pemesanan</dt><dd>Harga dan minimum order menyesuaikan kebutuhan serta wilayah.</dd></div></dl>
    <div class="tortila-proof-grid"><article><span>01</span><h3>Ukuran pilihan</h3><p>Sesuaikan ukuran kulit dengan kebutuhan menu dan cara penyajian.</p></article><article><span>02</span><h3>Untuk beragam usaha</h3><p>Informasi produk disusun untuk pembeli usaha dan kebutuhan distribusi.</p></article><article><span>03</span><h3>Konfirmasi langsung</h3><p>Tim membantu memastikan harga, ketersediaan, minimum order, dan pengiriman.</p></article></div>
  </section>

  <section class="offers-section tortila-products" id="produk"><div class="section-heading"><div><p class="eyebrow">Pilihan produk</p><h2>Temukan ukuran dan jenis kulit yang sesuai.</h2></div><p class="section-intro">Spesifikasi, kemasan, dan ketersediaan final akan mengikuti katalog resmi Tortila Pyramid.</p></div>
    <div class="tortila-product-grid" id="tortila-product-grid" aria-live="polite">
      <article class="tortila-product-card"><div class="tortila-product-mark">TP</div><p class="product-category">KULIT TORTILA</p><h3>Kulit Tortila Besar</h3><p>Ukuran 25 cm</p><a href="#kontak" data-contact="Tortila Pyramid">Tanyakan produk <span aria-hidden="true">↗</span></a></article>
      <article class="tortila-product-card"><div class="tortila-product-mark">TP</div><p class="product-category">KULIT TORTILA</p><h3>Kulit Tortila Sedang</h3><p>Ukuran 23 cm</p><a href="#kontak" data-contact="Tortila Pyramid">Tanyakan produk <span aria-hidden="true">↗</span></a></article>
      <article class="tortila-product-card"><div class="tortila-product-mark">TP</div><p class="product-category">KULIT TORTILA</p><h3>Kulit Tortila Mini</h3><p>Ukuran 20 cm</p><a href="#kontak" data-contact="Tortila Pyramid">Tanyakan produk <span aria-hidden="true">↗</span></a></article>
      <article class="tortila-product-card"><div class="tortila-product-mark">TP</div><p class="product-category">KULIT TORTILA</p><h3>Kulit Tortila Catering</h3><p>Ukuran 18 cm</p><a href="#kontak" data-contact="Tortila Pyramid">Tanyakan produk <span aria-hidden="true">↗</span></a></article>
      <article class="tortila-product-card"><div class="tortila-product-mark">TP</div><p class="product-category">KULIT PANGSIT</p><h3>Kulit Pangsit</h3><p>Informasi ukuran dan kemasan melalui tim.</p><a href="#kontak" data-contact="Tortila Pyramid">Tanyakan produk <span aria-hidden="true">↗</span></a></article>
      <article class="tortila-product-card"><div class="tortila-product-mark">TP</div><p class="product-category">KULIT DIMSUM</p><h3>Kulit Dimsum</h3><p>Informasi ukuran dan kemasan melalui tim.</p><a href="#kontak" data-contact="Tortila Pyramid">Tanyakan produk <span aria-hidden="true">↗</span></a></article>
    </div>
  </section>

  <section class="section tortila-operations" id="distribusi"><div class="section-heading"><div><p class="eyebrow">Mitra &amp; distribusi</p><h2>Informasi yang jelas sebelum melakukan pemesanan.</h2></div><p class="section-intro" data-tortila="factoryInfo">Keterangan produksi, kemasan, dan layanan akan disesuaikan dengan informasi resmi dari Tortila Pyramid.</p></div>
    <div class="tortila-ops-grid"><article class="tortila-ops-main"><p class="eyebrow">Layanan pelanggan bisnis</p><h3>Mulai dari kebutuhan produk Anda.</h3><p data-tortila="qualityNote">Ceritakan jenis produk, ukuran, jumlah, dan wilayah tujuan. Tim akan membantu memeriksa informasi yang sesuai.</p><div class="tortila-tags" id="tortila-buyer-tags"><span>Outlet kebab</span><span>Reseller</span><span>Grosir</span><span>Katering</span><span>Usaha dimsum</span></div><div class="tortila-tags tortila-area-tags" id="tortila-area-tags" hidden></div></article><div class="tortila-order-steps"><article><span>01</span><div><h4>Pilih produk</h4><p>Catat jenis dan ukuran yang dibutuhkan.</p></div></article><article><span>02</span><div><h4>Tanyakan penawaran</h4><p>Konfirmasi harga, minimum order, dan ketersediaan.</p></div></article><article><span>03</span><div><h4>Atur pengiriman</h4><p>Pastikan jadwal dan wilayah pengiriman dengan tim.</p></div></article></div></div>
    <p class="tortila-location" data-tortila="address"></p><div id="tortila-socials" class="tortila-socials" hidden></div>
  </section>

  <section class="section tortila-gallery-section" id="galeri" hidden><div class="section-heading"><div><p class="eyebrow">Galeri</p><h2>Produk dan proses Tortila Pyramid.</h2></div><p class="section-intro">Foto dan video resmi yang diunggah Owner.</p></div><div id="tortila-gallery" class="tortila-gallery-grid"></div><div id="tortila-videos" class="tortila-video-grid"></div></section>

  <section class="section faq-section" id="faq"><div class="section-heading"><div><p class="eyebrow">Pertanyaan umum</p><h2>Yang perlu diketahui sebelum memesan.</h2></div><p class="section-intro">Tim Tortila Pyramid dapat membantu menjelaskan kebutuhan produk dan distribusi.</p></div><div class="faq-list"><details><summary>Produk apa saja yang tersedia?<span>+</span></summary><p>Pilihan meliputi kulit tortila berbagai ukuran, kulit pangsit, dan kulit dimsum. Ketersediaan terbaru perlu dikonfirmasi.</p></details><details><summary>Bagaimana mengetahui harga dan minimum order?<span>+</span></summary><p>Hubungi tim Tortila Pyramid dengan menyebut jenis produk, jumlah, dan wilayah tujuan agar informasi yang diberikan sesuai.</p></details><details><summary>Apakah melayani reseller dan grosir?<span>+</span></summary><p>Informasikan rencana kebutuhan dan lokasi kepada tim untuk mengetahui ketentuan kemitraan dan distribusi yang berlaku.</p></details></div></section>

  <section class="section contact-section" id="kontak"><div class="contact-panel"><div><p class="eyebrow">Hubungi Tortila Pyramid</p><h2>Siapkan kebutuhan produk Anda.</h2><p>Sampaikan jenis produk, ukuran, jumlah, dan wilayah pengiriman agar tim dapat membantu dengan tepat.</p></div><a class="button button-primary" href="#" data-contact="Tortila Pyramid">Tanya via WhatsApp <span aria-hidden="true">↗</span></a></div><p class="setup-note"><span class="setup-icon">i</span> Informasi harga, stok, minimum order, dan ongkir mengikuti konfirmasi resmi tim.</p></section>
</main>
<footer class="site-footer"><div class="footer-top"><a class="brand brand-light" href="https://pyrai.net/"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>PYRAMID</strong><small>GROUP</small></span></a><p>Tortila Pyramid · Pangan &amp; distribusi</p></div><div class="footer-bottom"><span>© 2026 Tortila Pyramid</span><a href="#kontak">Hubungi tim</a><a href="https://pyrai.net/">Pyramid Group</a></div></footer>
<div class="toast" id="preview-toast" role="status" aria-live="polite"></div>
<script type="application/ld+json">{ld}</script>
</body></html>"""

def owner_page():
    return """<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta http-equiv="refresh" content="0;url=https://owner.pyrai.net/">
<title>Masuk Owner | PYRAI.NET</title>
<script>window.location.replace("https://owner.pyrai.net/");</script>
</head>
<body><p>Mengarahkan ke <a href="https://owner.pyrai.net/">Login Owner PYRAI.NET</a>…</p></body>
</html>"""

css = r"""
:root{--ink:#152c3b;--muted:#647580;--line:#e4e9e8;--paper:#fffefa;--wash:#f5f7f5;--accent:#e8a544;--deep:#173b4c;--mint:#dcefe9;--radius:22px;--shadow:0 18px 50px rgba(29,57,69,.09)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;color:var(--ink);background:var(--paper);font-family:'DM Sans',Arial,sans-serif;font-size:16px;line-height:1.55}h1,h2,h3,strong{font-family:Manrope,'DM Sans',Arial,sans-serif}a{color:inherit;text-decoration:none}button{font:inherit}button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #38a68d;outline-offset:4px}.skip-link{position:absolute;left:-999px;top:12px;background:#fff;padding:10px 14px;z-index:20}.skip-link:focus{left:12px}.site-header{height:82px;display:flex;align-items:center;justify-content:space-between;padding:0 max(5.2vw,24px);border-bottom:1px solid rgba(25,55,69,.08);background:rgba(255,254,250,.94);position:sticky;top:0;z-index:10;backdrop-filter:blur(16px)}.brand{display:flex;align-items:center;gap:12px;color:#14384a}.brand>span:last-child{display:flex;align-items:baseline;gap:6px;letter-spacing:.12em;font-family:Manrope,sans-serif;font-size:13px}.brand strong{font-size:13px}.brand small{font-size:9px;letter-spacing:.24em;color:#71838b}.brand-mark{width:32px;height:30px;display:flex;align-items:end;gap:3px;position:relative}.brand-mark i{display:block;background:#e4a03e;width:7px;border-radius:4px 4px 1px 1px;transform:skewY(-16deg)}.brand-mark i:nth-child(1){height:13px}.brand-mark i:nth-child(2){height:21px;background:#2f7f76}.brand-mark i:nth-child(3){height:28px;background:#193d51}.site-nav{display:flex;align-items:center;gap:34px;color:#52666f;font-size:13px;font-weight:600}.site-nav a:not(.nav-cta):hover,.text-link:hover{color:#1e766e}.nav-cta{padding:11px 16px;background:#173b4c;color:white;border-radius:99px}.nav-cta span{padding-left:6px}.menu-toggle{display:none}.hero{display:grid;grid-template-columns:1.02fr .98fr;gap:5vw;align-items:center;padding:78px max(8vw,36px) 82px;min-height:560px}.home-hero{background:radial-gradient(ellipse at 5% 10%,#f5f2e8 0,transparent 38%),#fbfaf6}.hero-copy{max-width:620px}.eyebrow{margin:0 0 17px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#5d7779}.eyebrow-accent{display:flex;gap:9px;align-items:center;color:#61736e}.eyebrow-dot,.live-dot{width:8px;height:8px;background:#55aa88;border-radius:99px;display:inline-block;box-shadow:0 0 0 4px #deeee6}.eyebrow-sep{color:#b3c1bc}.hero h1{font-size:clamp(40px,5vw,70px);line-height:1.05;letter-spacing:-.055em;margin:0;max-width:740px;font-weight:700}.hero h1 em{font-style:normal;color:#378779}.hero-lead{font-size:18px;line-height:1.7;color:#61717a;max-width:550px;margin:22px 0 26px}.hero-actions{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.button{border:0;display:inline-flex;align-items:center;gap:13px;padding:14px 20px;border-radius:99px;font-weight:700;font-size:13px;cursor:pointer;transition:transform .2s,box-shadow .2s,background .2s}.button:hover{transform:translateY(-2px)}.button-primary{background:#173b4c;color:white;box-shadow:0 9px 22px rgba(23,59,76,.16)}.button-primary:hover{background:#225569;box-shadow:0 12px 26px rgba(23,59,76,.22)}.button-quiet{color:#405961;background:transparent;border:1px solid #dce4e1}.button-quiet:hover{background:white}.button-outline{border:1px solid rgba(255,255,255,.38);color:white;margin-top:12px}.hero-note{font-size:12px;color:#7a898c;margin:21px 0 0;display:flex;align-items:center;gap:10px}.hero-note .live-dot{width:7px;height:7px;box-shadow:0 0 0 4px #e2eee9}.hero-art{height:390px;position:relative;border-radius:32px;background:linear-gradient(145deg,#eaf2ec,#d8e7df 58%,#c6ddd6);overflow:hidden;box-shadow:var(--shadow);isolation:isolate}.orb{position:absolute;border-radius:50%;filter:blur(1px);z-index:-1}.orb-one{width:300px;height:300px;background:rgba(250,249,238,.88);right:-70px;top:-105px}.orb-two{width:210px;height:210px;background:rgba(91,164,139,.22);left:-42px;bottom:-85px}.art-caption{position:absolute;top:27px;left:30px;display:flex;align-items:center;gap:11px;color:#204353}.art-caption-mark{font-family:Manrope;font-size:24px;font-weight:800;width:40px;height:40px;border:1px solid rgba(32,67,83,.18);display:grid;place-items:center;border-radius:13px;background:rgba(255,255,255,.42)}.art-caption strong,.art-caption small{display:block}.art-caption strong{font-size:10px;letter-spacing:.14em}.art-caption small{font-size:10px;color:#728881;margin-top:3px}.art-columns{position:absolute;bottom:72px;left:12%;right:12%;height:200px;display:flex;align-items:end;justify-content:center;gap:12px;perspective:500px}.art-column{position:relative;width:28%;max-width:120px;border-radius:18px 18px 6px 6px;display:flex;align-items:end;justify-content:center;padding-bottom:15px;color:rgba(255,255,255,.85);font-size:8px;font-weight:700;letter-spacing:.12em;box-shadow:0 18px 26px rgba(36,79,76,.13);transform:skewY(-5deg)}.c-one{height:120px;background:linear-gradient(145deg,#d7984e,#bd7640)}.c-two{height:166px;background:linear-gradient(145deg,#50968c,#31746d)}.c-three{height:205px;background:linear-gradient(145deg,#416a7d,#29495c)}.art-base{position:absolute;bottom:43px;left:7%;right:7%;height:25px;border-radius:50%;background:rgba(37,93,85,.15);filter:blur(5px)}.art-small-card{position:absolute;right:23px;bottom:18px;padding:14px 17px;border-radius:16px;background:rgba(255,255,255,.89);box-shadow:0 8px 24px rgba(32,70,73,.08);width:190px}.art-small-card span{font-size:9px;color:#659083;letter-spacing:.12em}.art-small-card strong{display:block;font-size:12px;line-height:1.35;margin-top:5px}.small-arrow{position:absolute;right:15px;top:15px;color:#367e75}.trust-strip{min-height:74px;border-top:1px solid #e8ece7;border-bottom:1px solid #e8ece7;display:flex;gap:25px;align-items:center;justify-content:center;flex-wrap:wrap;padding:16px 24px;background:#fffefa;color:#425861;font-size:12px}.trust-strip>span{color:#899692;text-transform:uppercase;letter-spacing:.13em;font-size:9px;font-weight:700}.trust-strip b{font-weight:600}.trust-strip i{width:4px;height:4px;border-radius:50%;background:#70a48f}.section{padding:92px max(8vw,36px)}.section-heading{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:34px}.section-heading h2,.about-content h2,.contact-panel h2{margin:0;font-size:clamp(30px,3.3vw,44px);line-height:1.12;letter-spacing:-.045em;max-width:680px}.section-heading .eyebrow{margin-bottom:14px}.section-intro{max-width:410px;margin:0;color:#718087;font-size:14px;line-height:1.75}.businesses-section{background:#fff}.business-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.business-card{--accent:#e9a443;position:relative;min-height:266px;border:1px solid #e7ebe8;border-radius:20px;padding:25px 25px 22px;background:#fff;transition:transform .22s,box-shadow .22s,border .22s;overflow:hidden}.business-card:before{content:"";position:absolute;right:-40px;top:-54px;width:145px;height:145px;border-radius:50%;background:color-mix(in srgb,var(--accent) 9%,transparent)}.business-card:hover{transform:translateY(-5px);box-shadow:var(--shadow);border-color:#d6e1dc}.card-top{display:flex;align-items:center;gap:10px;position:relative}.business-icon{width:38px;height:38px;border-radius:12px;background:color-mix(in srgb,var(--accent) 15%,white);color:var(--accent);display:grid;place-items:center;font-size:20px}.business-icon span{display:block}.card-top .eyebrow{margin:0;font-size:9px;letter-spacing:.12em}.card-arrow{margin-left:auto;color:#91a09b;font-size:17px}.business-card h3{font-size:19px;letter-spacing:-.025em;margin:20px 0 8px}.business-card p{font-size:13px;color:#76838a;line-height:1.65;margin:0 0 18px;max-width:300px}.text-link{font-size:12px;font-weight:700;color:#26776c}.about-section{position:relative;display:grid;grid-template-columns:1.2fr .8fr;gap:8vw;align-items:center;padding:83px max(8vw,36px);background:#173b4c;color:white;overflow:hidden}.about-content,.about-aside{position:relative;z-index:1}.eyebrow-light{color:#a7cabe}.about-content h2{max-width:620px}.about-content>p:not(.eyebrow){color:#c0d0d1;max-width:570px;line-height:1.8;margin:21px 0}.about-aside{border-left:1px solid rgba(255,255,255,.2);padding-left:34px;color:#c6d7d4;max-width:320px}.about-aside p{font-size:14px;line-height:1.8}.big-asterisk{font-size:42px;color:#e5a33f}.about-decoration{position:absolute;right:5%;top:-95px;display:flex;align-items:end;gap:18px;opacity:.09}.about-decoration span{width:70px;background:white;border-radius:50px 50px 0 0;transform:skewY(-8deg)}.about-decoration span:nth-child(1){height:280px}.about-decoration span:nth-child(2){height:400px}.about-decoration span:nth-child(3){height:520px}.contact-section{background:#f8f8f4}.contact-panel{padding:34px 38px;border-radius:24px;background:#e9f1eb;display:flex;align-items:center;justify-content:space-between;gap:24px}.contact-panel h2{font-size:30px}.contact-panel p:not(.eyebrow){color:#6c7e7d;margin:11px 0 0;max-width:580px;font-size:13px}.contact-panel .eyebrow{margin-bottom:12px}.setup-note{display:flex;align-items:flex-start;gap:10px;color:#84908e;font-size:11px;margin:19px 2px 0}.setup-icon{flex:none;display:inline-grid;place-items:center;width:17px;height:17px;border:1px solid #aebbb6;color:#617b75;border-radius:50%;font-size:10px;font-weight:700}.site-footer{background:#102d3b;color:#c7d5d5;padding:38px max(8vw,36px) 22px}.footer-top{display:flex;align-items:center;justify-content:space-between;padding-bottom:30px;border-bottom:1px solid rgba(255,255,255,.14)}.brand-light{color:#eef7f3}.brand-light small{color:#a8bcbd}.footer-top p{font-size:12px;color:#9fb4b5}.footer-bottom{display:flex;justify-content:space-between;gap:18px;align-items:center;padding-top:19px;color:#9fb4b5;font-size:10px}.footer-bottom a:hover{color:white}.preview-label{padding:5px 9px;border:1px solid rgba(255,255,255,.18);border-radius:99px}.crumb{padding:18px max(8vw,36px);font-size:11px;color:#84928f;display:flex;gap:10px;align-items:center}.crumb a{color:#32796f;font-weight:600}.business-hero{padding-top:54px;padding-bottom:62px;min-height:478px;background:linear-gradient(115deg,#f8f7f2,#fffefa 57%)}.business-hero h1{font-size:clamp(37px,4.4vw,60px);max-width:690px}.business-hero h1:after{content:"";display:block;width:65px;height:4px;border-radius:4px;background:var(--accent);margin-top:24px}.business-hero .hero-lead{font-size:16px;max-width:530px}.business-hero .eyebrow-dot{background:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 20%,white)}.business-visual{height:330px;border-radius:30px;background:linear-gradient(150deg,color-mix(in srgb,var(--accent) 22%,white),#f0f3ed);position:relative;overflow:hidden;box-shadow:var(--shadow);display:flex;align-items:center;justify-content:center}.visual-ring{position:absolute;width:260px;height:260px;border:1px solid color-mix(in srgb,var(--accent) 32%,white);border-radius:50%;box-shadow:0 0 0 28px color-mix(in srgb,var(--accent) 8%,transparent),0 0 0 56px color-mix(in srgb,var(--accent) 5%,transparent)}.visual-spark{position:absolute;top:42px;right:16%;color:var(--accent);font-size:30px}.visual-label{position:relative;text-align:center;color:#5a6e70;letter-spacing:.2em;font-size:10px;line-height:1.7}.visual-label b{color:#173b4c;font-size:19px;letter-spacing:.07em}.visual-pill{position:absolute;bottom:67px;left:50%;transform:translateX(-50%);background:white;border:1px solid rgba(42,70,75,.08);padding:8px 14px;border-radius:99px;color:#617876;font-size:10px;white-space:nowrap}.visual-footer{position:absolute;bottom:19px;left:22px;right:22px;display:flex;justify-content:space-between;color:#768984;font-size:9px;letter-spacing:.14em}.detail-intro{padding-top:70px}.facts-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #e6ebe7;border-radius:17px;overflow:hidden;margin:34px 0 0}.facts-grid>div{padding:20px 22px;border-right:1px solid #e6ebe7}.facts-grid>div:last-child{border:0}.facts-grid dt{font-size:10px;color:#899690;text-transform:uppercase;letter-spacing:.1em}.facts-grid dd{margin:8px 0 0;font-family:Manrope;font-size:13px;font-weight:700;color:#334e59}.offers-section{padding:82px max(8vw,36px);background:#f6f7f3}.offer-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.offer-card{background:#fff;border:1px solid #e7ebe7;border-radius:18px;padding:23px;min-height:176px}.offer-number{font-size:10px;letter-spacing:.16em;color:var(--accent);font-weight:700}.offer-card h3{margin:18px 0 7px;font-size:17px}.offer-card p{color:#77858a;font-size:12px;line-height:1.7;margin:0}.faq-section{padding-top:80px}.faq-list{max-width:820px;border-top:1px solid #dfe7e2}.faq-list details{border-bottom:1px solid #dfe7e2;padding:19px 3px}.faq-list summary{list-style:none;cursor:pointer;font-size:14px;font-weight:700;display:flex;justify-content:space-between;gap:18px}.faq-list summary::-webkit-details-marker{display:none}.faq-list summary span{font-size:20px;color:#53887c;font-weight:400}.faq-list details[open] summary span{transform:rotate(45deg)}.faq-list details p{max-width:700px;margin:12px 0 0;color:#718087;font-size:13px;line-height:1.75}.business-page .contact-section{padding-top:35px}.toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,18px);opacity:0;pointer-events:none;background:#153a49;color:white;border-radius:14px;padding:13px 17px;box-shadow:0 12px 30px rgba(12,40,52,.25);font-size:12px;max-width:calc(100% - 32px);transition:opacity .2s,transform .2s;z-index:30}.toast.show{opacity:1;transform:translate(-50%,0)}@media(max-width:900px){.hero{padding-left:6vw;padding-right:6vw;gap:4vw}.section,.businesses-section,.offers-section,.faq-section,.contact-section{padding-left:6vw;padding-right:6vw}.about-section{padding-left:6vw;padding-right:6vw}.business-grid{grid-template-columns:repeat(2,1fr)}.hero-art{height:330px}.business-visual{height:300px}.site-nav{gap:20px}}@media(max-width:680px){.site-header{height:68px;padding:0 20px}.menu-toggle{display:block;border:1px solid #dce5e0;background:white;color:#294d58;border-radius:99px;padding:8px 13px;font-size:12px;font-weight:700}.site-nav{display:none;position:absolute;top:67px;left:0;right:0;padding:16px 20px 22px;background:#fffefa;border-bottom:1px solid #e5ebe6;box-shadow:0 16px 22px rgba(20,44,58,.08);align-items:stretch;flex-direction:column;gap:6px}.site-nav.open{display:flex}.site-nav a{padding:12px}.site-nav .nav-cta{text-align:center}.hero{grid-template-columns:1fr;padding:48px 22px 50px;gap:31px;min-height:auto}.hero h1{font-size:clamp(38px,12vw,54px)}.hero-lead{font-size:15px;margin:17px 0 22px}.hero-art{height:290px;border-radius:23px}.art-columns{height:150px;bottom:56px}.c-one{height:90px}.c-two{height:125px}.c-three{height:153px}.art-small-card{right:12px;bottom:10px;width:156px;padding:10px 12px}.art-small-card strong{font-size:10px}.trust-strip{justify-content:flex-start;gap:14px;font-size:10px;padding:16px 22px}.trust-strip i{display:none}.section,.offers-section,.faq-section,.contact-section{padding:60px 22px}.section-heading{display:block;margin-bottom:25px}.section-heading h2,.about-content h2{font-size:32px}.section-intro{font-size:13px;margin-top:13px}.business-grid,.offer-grid{grid-template-columns:1fr;gap:12px}.business-card{min-height:220px;padding:22px}.business-card h3{margin-top:16px}.about-section{grid-template-columns:1fr;gap:26px;padding:60px 22px}.about-aside{border-left:0;border-top:1px solid rgba(255,255,255,.22);padding:22px 0 0;max-width:none}.about-aside p{margin-bottom:0}.contact-panel{align-items:flex-start;flex-direction:column;padding:25px 22px}.contact-panel h2{font-size:26px}.contact-panel .button{align-self:stretch;justify-content:center}.footer-top{display:block}.footer-top p{margin:17px 0 0}.footer-bottom{align-items:flex-start;flex-direction:column;gap:10px}.crumb{padding:15px 22px}.business-hero{padding-top:36px;padding-bottom:44px}.business-hero h1{font-size:clamp(36px,11vw,51px)}.business-visual{height:255px;border-radius:22px}.visual-ring{width:190px;height:190px}.visual-pill{bottom:55px}.facts-grid{grid-template-columns:1fr}.facts-grid>div{border-right:0;border-bottom:1px solid #e6ebe7;padding:15px 18px}.facts-grid>div:last-child{border-bottom:0}.detail-intro{padding-top:50px}.offers-section{padding-top:55px;padding-bottom:55px}.offer-card{min-height:unset}.faq-section{padding-top:55px}.faq-list summary{font-size:13px}.business-page .contact-section{padding-top:20px}.preview-label{white-space:normal}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
"""

css += r"""
.tortila-hero{background:#26392f}.tortila-page .hero-full-bleed .hero-copy{max-width:760px}.tortila-page .hero-full-bleed h1{max-width:760px}.tortila-page .hero-full-bleed .video-label{right:7vw;bottom:72px;text-align:right}.tortila-page .hero-full-bleed .video-footer{left:8vw;right:8vw}.tortila-header .brand small{color:#9b7443}.tortila-trust{background:#fff}.tortila-intro{padding-top:76px;padding-bottom:76px}.tortila-proof-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:30px}.tortila-proof-grid article{background:#f5f6f1;border-radius:16px;padding:19px}.tortila-proof-grid article>span{font-size:10px;letter-spacing:.14em;color:#b27f39;font-weight:800}.tortila-proof-grid h3{font-size:15px;margin:17px 0 6px}.tortila-proof-grid p{margin:0;color:#738079;font-size:12px;line-height:1.7}.tortila-products{background:#f4f5f0}.tortila-product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}.tortila-product-card{position:relative;min-height:260px;overflow:hidden;border:1px solid #e4e8e0;border-radius:19px;padding:22px;background:linear-gradient(155deg,#fff 35%,#f6f4ec)}.tortila-product-mark{width:56px;height:56px;border-radius:17px;display:grid;place-items:center;background:#e9eee4;color:#52816b;font:800 17px Manrope,Arial,sans-serif;letter-spacing:.04em}.tortila-product-card>img{display:block;width:100%;height:165px;object-fit:cover;border-radius:12px;margin:-5px 0 16px}.tortila-product-card .product-category{margin:23px 0 7px;color:#9a7544;font-size:9px;font-weight:800;letter-spacing:.16em}.tortila-product-card h3{font-size:18px;margin:0 0 8px}.tortila-product-card p:not(.product-category){margin:0;color:#728078;font-size:12px;line-height:1.65}.tortila-product-card a{position:absolute;left:22px;bottom:20px;color:#397562;font-weight:700;font-size:11px}.tortila-product-card a span{margin-left:5px}.tortila-ops-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:18px}.tortila-ops-main{padding:30px;border-radius:22px;background:#183e36;color:white}.tortila-ops-main .eyebrow{color:#b7d3c2}.tortila-ops-main h3{font-size:27px;line-height:1.2;max-width:440px;margin:0 0 12px}.tortila-ops-main>p:not(.eyebrow){max-width:520px;color:#d2e1d7;font-size:13px;line-height:1.75}.tortila-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:21px}.tortila-tags span{border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:7px 11px;font-size:10px;color:#e4eee7}.tortila-order-steps{display:grid;gap:10px}.tortila-order-steps article{display:flex;align-items:flex-start;gap:15px;padding:17px;border:1px solid #e5e9e3;border-radius:15px;background:#fff}.tortila-order-steps article>span{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:50%;background:#edf3ec;color:#43846e;font-size:9px;font-weight:800}.tortila-order-steps h4{margin:1px 0 3px;font-size:13px}.tortila-order-steps p{margin:0;color:#78847e;font-size:11px;line-height:1.6}.tortila-location{margin:20px 0 0;color:#667a70;font-size:12px}.tortila-area-tags{margin-top:8px}.tortila-socials{display:flex;flex-wrap:wrap;gap:9px;margin-top:12px}.tortila-socials a{font-size:11px;font-weight:700;color:#397562;border:1px solid #dce8df;border-radius:99px;padding:8px 12px}.tortila-gallery-grid,.tortila-video-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.tortila-gallery-grid img,.tortila-video-grid video{width:100%;height:230px;object-fit:cover;border-radius:16px;background:#edf0e8}.tortila-video-grid{margin-top:12px}.tortila-gallery-section[hidden]{display:none}@media(max-width:850px){.tortila-product-grid{grid-template-columns:repeat(2,1fr)}.tortila-ops-grid{grid-template-columns:1fr}}@media(max-width:680px){.tortila-hero .video-label{display:none}.tortila-page .hero-full-bleed{min-height:680px}.tortila-proof-grid,.tortila-product-grid{grid-template-columns:1fr}.tortila-proof-grid article{padding:17px}.tortila-product-card{min-height:240px}.tortila-ops-main{padding:24px}.tortila-gallery-grid,.tortila-video-grid{grid-template-columns:1fr 1fr}.tortila-gallery-grid img,.tortila-video-grid video{height:160px}}
"""

css += r"""
.webai-page{--accent:#416fda}.webai-page .site-nav .nav-cta{background:#365ec2}.webai-page .business-hero{background:radial-gradient(ellipse at 8% 8%,#e9edff 0,transparent 38%),linear-gradient(115deg,#f8f8ff,#fffefa 62%)}.webai-page .business-hero h1{max-width:720px}.webai-page .business-hero h1:after{background:linear-gradient(90deg,#416fda,#9a7bff)}.webai-page .button-primary{background:#345fd0}.webai-page .button-primary:hover{background:#284eae}.webai-visual{isolation:isolate;background:linear-gradient(145deg,#142240,#263f75 58%,#416fda)}.webai-visual .hero-video,.webai-visual .video-shade{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.webai-visual .hero-video{opacity:.22}.webai-visual .video-shade{background:linear-gradient(135deg,rgba(8,18,47,.18),rgba(24,38,94,.63))}.webai-orbit{position:relative;z-index:1;width:min(245px,72%);aspect-ratio:1;border:1px solid rgba(255,255,255,.35);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 0 0 23px rgba(255,255,255,.06),0 0 0 48px rgba(255,255,255,.045)}.webai-orbit:before,.webai-orbit:after{content:"";position:absolute;inset:23px;border:1px solid rgba(255,255,255,.22);border-radius:50%}.webai-orbit:after{inset:48px}.webai-orbit span{font:800 70px Manrope,Arial,sans-serif;letter-spacing:-.1em}.webai-orbit i{position:absolute;top:17%;right:10%;font:800 10px Manrope;letter-spacing:.18em;font-style:normal}.webai-orbit b{position:absolute;bottom:15%;font-size:8px;letter-spacing:.14em;color:#dbe5ff}.webai-visual .video-footer{z-index:2;color:#e3eaff}.webai-proof{display:flex;justify-content:center;align-items:center;gap:24px;padding:20px 24px;background:#f3f5ff;color:#40557e;font-size:12px;font-weight:700}.webai-proof i{width:5px;height:5px;border-radius:50%;background:#748be1}.webai-features{background:#fff}.webai-feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.webai-feature{min-height:190px;padding:24px;border:1px solid #e3e8f4;border-radius:19px;background:linear-gradient(145deg,#fff,#f8f9ff)}.webai-feature>span{font-size:10px;letter-spacing:.16em;color:#416fda;font-weight:800}.webai-feature h3{font-size:19px;margin:25px 0 8px}.webai-feature p{margin:0;color:#6d7a91;font-size:13px;line-height:1.7}.webai-capabilities{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin-top:28px}.webai-capabilities span{padding:9px 13px;border:1px solid #e0e6f5;border-radius:99px;background:#fbfcff;color:#526582;font-size:11px;font-weight:700}.webai-pricing{background:#f3f5fb}.webai-plans{display:grid;gap:18px}.webai-plan{padding:25px;border:1px solid #e1e6f0;border-radius:22px;background:#fff;box-shadow:0 12px 35px rgba(25,47,92,.045)}.webai-plan-head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:19px}.webai-plan-head .eyebrow{margin:0 0 4px;color:#6680c9}.webai-plan-head h3{margin:0;font-size:26px}.webai-plan-head>p{margin:0;color:#345bc5;font:800 17px Manrope,Arial,sans-serif}.webai-plan-head small{color:#78859a;font:500 11px 'DM Sans',Arial,sans-serif}.webai-price-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.webai-price-card{padding:15px;border:1px solid #e5e9f2;border-radius:15px;background:#fbfcff;min-width:0}.webai-price-top{display:flex;justify-content:space-between;align-items:center;gap:6px}.webai-price-top h4{margin:0;font-size:13px}.webai-term-tag{white-space:nowrap;padding:4px 7px;border-radius:99px;background:#edf1ff;color:#526bc0;font-size:8px;font-weight:800}.webai-price-total{margin:18px 0 3px;color:#182d50;font:800 clamp(16px,1.5vw,20px) Manrope,Arial,sans-serif;letter-spacing:-.035em}.webai-price-month{margin:0 0 14px;color:#748096;font-size:10px}.webai-buy{width:100%;justify-content:center;gap:6px;padding:11px 10px;font-size:10px;border-radius:11px}.webai-plan-note{margin:13px 0 0;color:#8691a2;font-size:10px}.webai-secure-note{display:flex;justify-content:center;gap:9px;align-items:center;margin:22px 0 0;color:#63748f;text-align:center;font-size:12px}.webai-secure-note span{display:grid;place-items:center;width:19px;height:19px;border-radius:50%;background:#e1f3eb;color:#2d8c68;font-size:11px;font-weight:800}.webai-steps{background:#fff}.webai-step-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}.webai-step-grid article{padding:23px;border-radius:17px;background:#f6f7fc}.webai-step-grid article>span{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:#e5eaff;color:#416fda;font-size:10px;font-weight:800}.webai-step-grid h3{font-size:16px;margin:16px 0 5px}.webai-step-grid p{font-size:12px;color:#778398;line-height:1.65;margin:0}.webai-last-cta{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:44px;padding:30px 34px;border-radius:22px;background:linear-gradient(120deg,#192c55,#365fc6);color:#fff}.webai-last-cta h2{max-width:610px;margin:0;font-size:clamp(25px,3vw,36px);line-height:1.16;letter-spacing:-.04em}.webai-last-cta p:not(.eyebrow){margin:10px 0 0;color:#d6e0ff;font-size:12px}.webai-last-cta .button{white-space:nowrap;background:#fff;color:#2d54bd}.webai-page .faq-section{padding-bottom:72px}@media(max-width:900px){.webai-price-grid{grid-template-columns:repeat(2,1fr)}.webai-feature-grid{grid-template-columns:1fr 1fr}}@media(max-width:680px){.webai-proof{justify-content:flex-start;overflow:auto;gap:15px;white-space:nowrap;font-size:10px}.webai-proof i{flex:none}.webai-feature-grid,.webai-step-grid{grid-template-columns:1fr}.webai-feature{min-height:unset;padding:20px}.webai-feature h3{margin:15px 0 6px}.webai-pricing{padding-top:52px;padding-bottom:52px}.webai-plan{padding:16px}.webai-plan-head{align-items:flex-start;flex-direction:column}.webai-plan-head>p{font-size:15px}.webai-price-grid{grid-template-columns:1fr 1fr;gap:8px}.webai-price-card{padding:12px}.webai-price-top{align-items:flex-start;flex-direction:column}.webai-price-total{font-size:17px;margin-top:13px}.webai-buy{font-size:9px;padding:10px 6px}.webai-secure-note{align-items:flex-start;font-size:10px}.webai-last-cta{align-items:stretch;flex-direction:column;padding:24px 21px}.webai-last-cta .button{justify-content:center}.webai-page .business-hero{padding-top:36px}.webai-orbit{width:185px}.webai-orbit span{font-size:56px}}
"""

css += r"""
.webai-page .business-hero h1{max-width:700px}.webai-page .business-hero .button-primary,.webai-prompt .button{background:linear-gradient(100deg,#f8d34f,#ffbd35);color:#192348;box-shadow:0 10px 26px rgba(70,62,155,.2)}.webai-page .business-hero .button-primary:hover,.webai-prompt .button:hover{background:#ffe078}.webai-proof{background:linear-gradient(100deg,#172345,#30276d 60%,#273e83);color:#eef2ff}.webai-proof i{background:#8acfff;box-shadow:0 0 10px #67baff}.webai-prompt{display:flex;align-items:center;justify-content:space-between;gap:28px;margin:0;padding:54px max(8vw,36px);background:radial-gradient(ellipse at 90% 0%,rgba(112,76,255,.45),transparent 40%),linear-gradient(120deg,#121d3d,#27235e 62%,#33236a);color:#fff}.webai-prompt>div{max-width:730px}.webai-prompt .eyebrow{color:#a7b9ff}.webai-prompt h2{font:800 clamp(28px,3.7vw,46px)/1.12 Manrope,Arial,sans-serif;letter-spacing:-.045em;margin:0}.webai-prompt p:not(.eyebrow){max-width:620px;color:#d1d9f6;font-size:14px;line-height:1.75;margin:15px 0 0}.webai-prompt .button{white-space:nowrap}.webai-audience{background:#fff}.webai-audience-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:13px}.webai-audience-grid article{padding:21px;border:1px solid #e7e9f2;border-radius:17px;background:linear-gradient(150deg,#fff,#f7f8ff)}.webai-audience-grid article>span{color:#657ce1;font-size:10px;font-weight:800;letter-spacing:.15em}.webai-audience-grid h3{margin:18px 0 7px;font-size:17px}.webai-audience-grid p{margin:0;color:#748099;font-size:12px;line-height:1.7}.webai-feature-grid{grid-template-columns:repeat(3,1fr)}@media(max-width:900px){.webai-audience-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:680px){.webai-prompt{align-items:stretch;flex-direction:column;padding:45px 22px}.webai-prompt .button{justify-content:center}.webai-audience-grid{grid-template-columns:1fr 1fr;gap:9px}.webai-audience-grid article{padding:15px}.webai-audience-grid h3{margin:12px 0 6px}.webai-feature-grid{grid-template-columns:1fr 1fr}}
"""

js = r"""
document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.site-nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
  const toast=document.getElementById('preview-toast');let timer;
  document.querySelectorAll('[data-contact]').forEach(button=>button.addEventListener('click',()=>{
    if(!toast)return;
    const topic=button.getAttribute('data-contact')||'Pyramid Group';
    toast.textContent='Kanal kontak untuk '+topic+' belum dikonfigurasi pada pratinjau. Nomor resmi dan jalur transaksi akan ditambahkan Owner sebelum peluncuran.';
    toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),5000);
  }));
});
"""

(DIST/"assets").mkdir(parents=True,exist_ok=True)
(ASSET/"site.css").write_text(css+(ROOT/"scripts/owner.css").read_text(encoding="utf-8"),encoding="utf-8")
(ASSET/"site.js").write_text((ROOT/"scripts/site.js").read_text(encoding="utf-8"),encoding="utf-8")
defaults = {
    "home": {
        "title": "Satu ekosistem. Banyak cara tumbuh.",
        "lead": "Temukan usaha, produk, dan layanan Pyramid Group—dari pangan hingga pendidikan dan teknologi digital.",
        "ctaLabel": "Jelajahi usaha", "accent": "#173b4c", "contactUrl": "", "paymentGateway": "none",
        "seoTitle": "Pyramid Group — Ekosistem Usaha dan Layanan",
        "seoDescription": "Kenali usaha Pyramid Group: pangan dan distribusi, akomodasi, jasa pembuatan website, commerce, pendidikan, dan platform digital.",
        "videoUrl": "/assets/hero-pyramid.mp4"
    }
}
for b in BUSINESSES:
    defaults[b["slug"]] = {
        "title": b["title"], "lead": b["lead"], "ctaLabel": b["cta"],
        "accent": b["accent"], "contactUrl": "", "paymentGateway": "none",
        "seoTitle": b["name"]+" | "+b["title"],
        "seoDescription": b["description"], "videoUrl": "/assets/hero-pyramid.mp4"
    }
defaults["tortila"].update({"heroLayout":"full-bleed","heroHeight":760,"backgroundColor":"#273a30","textColor":"#ffffff","headerStyle":"glass","heroMediaMode":"video","tortilaConfig":{"tagline":"TORTILA PYRAMID","description":"Kulit tortila berbagai ukuran, kulit pangsit, dan kulit dimsum.","about":"Tortila Pyramid memproduksi dan mendistribusikan kulit tortila serta pilihan kulit pangan untuk kebutuhan usaha kuliner.","factoryInfo":"Keterangan produksi, kemasan, dan layanan akan disesuaikan dengan informasi resmi dari Tortila Pyramid.","qualityNote":"Ceritakan jenis produk, ukuran, jumlah, dan wilayah tujuan. Tim akan membantu memeriksa informasi yang sesuai.","address":"","mapsUrl":"","instagramUrl":"","tiktokUrl":"","distributionAreas":[],"buyerSegments":["Outlet kebab","Reseller","Grosir","Katering","Usaha dimsum"],"galleryUrls":[],"videoUrls":[],"products":[{"name":"Kulit Tortila Besar","size":"25 cm","packageInfo":"","weight":"","description":"Untuk kebutuhan menu kebab berukuran besar.","imageUrl":"","scalevProductId":"","scalevVariantId":""},{"name":"Kulit Tortila Sedang","size":"23 cm","packageInfo":"","weight":"","description":"Pilihan ukuran untuk kebutuhan outlet kebab.","imageUrl":"","scalevProductId":"","scalevVariantId":""},{"name":"Kulit Tortila Mini","size":"20 cm","packageInfo":"","weight":"","description":"Pilihan kulit tortila ukuran mini.","imageUrl":"","scalevProductId":"","scalevVariantId":""},{"name":"Kulit Tortila Catering","size":"18 cm","packageInfo":"","weight":"","description":"Pilihan ukuran catering.","imageUrl":"","scalevProductId":"","scalevVariantId":""},{"name":"Kulit Pangsit","size":"","packageInfo":"","weight":"","description":"Informasi ukuran dan kemasan melalui tim.","imageUrl":"","scalevProductId":"","scalevVariantId":""},{"name":"Kulit Dimsum","size":"","packageInfo":"","weight":"","description":"Informasi ukuran dan kemasan melalui tim.","imageUrl":"","scalevProductId":"","scalevVariantId":""}]}})
(ASSET/"settings-defaults.js").write_text("window.PYRAI_DEFAULTS = "+json.dumps(defaults, ensure_ascii=False)+";", encoding="utf-8")
(DIST/"index.html").write_text(home(),encoding="utf-8")
owner_dir=DIST/"owner"; owner_dir.mkdir(exist_ok=True); (owner_dir/"index.html").write_text(owner_page(),encoding="utf-8")
for b in BUSINESSES:
    page_dir=DIST/b["slug"]; page_dir.mkdir(parents=True,exist_ok=True)
    if b["slug"] == "tortila":
        (page_dir/"index.html").write_text(tortila_page(b),encoding="utf-8")
    elif b["slug"] != "villa":
        (page_dir/"index.html").write_text(business_page(b),encoding="utf-8")
    # Include host-root-ready copy for later publication to a dedicated business subdomain.
    root_dir=DIST/"subdomains"/b["slug"]; root_dir.mkdir(parents=True,exist_ok=True)
    (root_dir/"index.html").write_text(tortila_page(b) if b["slug"]=="tortila" else business_page(b),encoding="utf-8")
    root_assets=root_dir/"assets"; root_assets.mkdir(exist_ok=True)
    for asset in ASSET.iterdir():
        if asset.is_file(): shutil.copy2(asset,root_assets/asset.name)
    (root_dir/"robots.txt").write_text("User-agent: *\nDisallow: /\n",encoding="utf-8")
    (root_dir/"sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+business_url(b["slug"])+'</loc></url></urlset>\n',encoding="utf-8")
(DIST/"robots.txt").write_text("User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /owner/\nSitemap: https://pyrai.net/sitemap.xml\n",encoding="utf-8")
# Bundle the AdSense seller verification file in the site root and Cloudflare Worker assets.
shutil.copy2(ROOT / "public" / "ads.txt", DIST / "ads.txt")
# The former Rental Pyramid location is now the standalone Website Design Service page.
SERVICE_SOURCE = ROOT / "website-design-service"
if not (SERVICE_SOURCE / "index.html").is_file():
    raise SystemExit("website-design-service/index.html is required to build the replacement page")
for target in (DIST / "rental", DIST / "subdomains" / "rental"):
    target.mkdir(parents=True, exist_ok=True)
    for internal_file in ("README.md", "QA_REPORT.md"):
        (target / internal_file).unlink(missing_ok=True)
    for filename in ("index.html", "app.js", "config.js", "styles.css"):
        shutil.copy2(SERVICE_SOURCE / filename, target / filename)
    shutil.copytree(SERVICE_SOURCE / "assets", target / "assets", dirs_exist_ok=True)

(DIST/"sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"\n".join(f"  <url><loc>{url}</loc></url>" for url in ["https://pyrai.net/","https://pyrai.net/aplikasi/"]+[business_url(b["slug"]) for b in BUSINESSES]+["https://pyrai.net/aku-muslim/"])+"\n</urlset>\n",encoding="utf-8")
# Export catalog/config data for the editor or future CMS integration.
(ROOT/"content").mkdir(exist_ok=True)
# Copy isolated AKU MUSLIM landing page into static distribution (no React runtime required).
AKU_MUSLIM_SOURCE = ROOT / "aku-muslim"
AKU_MUSLIM_TARGET = DIST / "aku-muslim"
AKU_MUSLIM_TARGET.mkdir(parents=True, exist_ok=True)
for filename in ("index.html", "styles.css", "app.js"):
    source = AKU_MUSLIM_SOURCE / filename
    if not source.is_file():
        raise SystemExit(f"AKU MUSLIM file missing: {source}")
    shutil.copy2(source, AKU_MUSLIM_TARGET / filename)

(ROOT/"content/businesses.json").write_text(json.dumps(BUSINESSES,ensure_ascii=False,indent=2),encoding="utf-8")
APP_HUB_SOURCE = ROOT / "aplikasi"
APP_HUB_TARGET = DIST / "aplikasi"
if not (APP_HUB_SOURCE / "index.html").is_file():
    raise SystemExit("aplikasi/index.html is required to build the application hub")
APP_HUB_TARGET.mkdir(parents=True, exist_ok=True)
shutil.copy2(APP_HUB_SOURCE / "index.html", APP_HUB_TARGET / "index.html")

print(f"Generated home + {len(BUSINESSES)} business pages")

