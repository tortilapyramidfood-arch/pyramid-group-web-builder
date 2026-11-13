(() => {
  const defaults=window.PYRAI_DEFAULTS||{};
  const esc=v=>String(v??"");
  const safeUrl=v=>{try{const u=new URL(v,location.href);return ["https:","http:"].includes(u.protocol)?u.href:""}catch{return ""}};
  function waUrl(number,message){
    let n=String(number||"").replace(/\D/g,"");if(n.startsWith("0"))n="62"+n.slice(1);else if(n&&!n.startsWith("62"))n="62"+n;
    return n?"https://wa.me/"+n+"?text="+encodeURIComponent(message||"Halo, saya ingin bertanya."):"";
  }
  function apply(settings){
    const id=document.body?.dataset.siteId;if(!id||id==="owner")return;
    const saved=settings[id]||{},cfg={...(defaults[id]||{}),...saved};
    if(!Object.keys(saved).length)return;
    const setText=(selector,value)=>{const e=document.querySelector(selector);if(e&&value)e.textContent=value};
    setText('[data-setting="title"]',cfg.title);setText('[data-setting="lead"]',cfg.lead);setText('[data-setting="ctaLabel"]',cfg.ctaLabel);
    if(cfg.accent){document.body.style.setProperty("--accent",cfg.accent);document.querySelector('meta[name="theme-color"]')?.setAttribute("content",cfg.accent)}
    if(cfg.seoTitle){document.title=cfg.seoTitle;document.querySelector('meta[property="og:title"]')?.setAttribute("content",cfg.seoTitle)}
    if(cfg.seoDescription){document.querySelector('meta[name="description"]')?.setAttribute("content",cfg.seoDescription);document.querySelector('meta[property="og:description"]')?.setAttribute("content",cfg.seoDescription)}
    const hero=document.querySelector(".hero"),visual=document.querySelector(".hero-art,.business-visual");
    if(hero){
      hero.style.setProperty("--owner-hero-height",Math.max(420,Math.min(1000,Number(cfg.heroHeight)||600))+"px");
      if(cfg.backgroundColor){hero.style.setProperty("--owner-hero-bg",cfg.backgroundColor);if(!cfg.backgroundImageUrl)hero.style.backgroundImage="none"}
      if(cfg.textColor)hero.style.setProperty("--owner-hero-text",cfg.textColor);
      if(cfg.heroLayout==="full-bleed")hero.classList.add("hero-full-bleed");else hero.classList.remove("hero-full-bleed");
      if(cfg.backgroundImageUrl){const u=safeUrl(cfg.backgroundImageUrl);if(u)hero.style.backgroundImage='linear-gradient(120deg,rgba(15,40,52,.76),rgba(15,40,52,.16)),url("'+u+'")'}
    }
    if(visual){
      if(cfg.heroPosition)visual.style.backgroundPosition=cfg.heroPosition;
      if(cfg.heroImageUrl){const u=safeUrl(cfg.heroImageUrl);if(u)visual.style.backgroundImage='linear-gradient(180deg,rgba(13,36,47,.04),rgba(10,34,45,.48)),url("'+u+'")'}
      if(cfg.videoUrl){
        let v=visual.querySelector("video[data-owner-video]")||visual.querySelector("video");
        if(!v){v=document.createElement("video");v.className="hero-video";visual.prepend(v)}
        v.dataset.ownerVideo="1";v.autoplay=true;v.muted=true;v.loop=true;v.playsInline=true;v.preload="metadata";
        const u=safeUrl(cfg.videoUrl);if(u&&v.currentSrc!==u&&v.getAttribute("src")!==u){v.src=u;v.load()}
        if(cfg.heroImageUrl){const poster=safeUrl(cfg.heroImageUrl);if(poster)v.poster=poster}
        v.hidden=cfg.heroMediaMode==="photo";
        if(cfg.heroMediaMode==="photo"&&cfg.heroImageUrl){const photo=safeUrl(cfg.heroImageUrl);if(photo)visual.style.backgroundImage='linear-gradient(180deg,rgba(13,36,47,.04),rgba(10,34,45,.25)),url("'+photo+'")'}
        visual.classList.add("video-frame");
      }
    }
    if(cfg.headerStyle==="solid")document.querySelector(".site-header")?.classList.add("owner-solid-header");
    else document.querySelector(".site-header")?.classList.remove("owner-solid-header");
    if(cfg.logoUrl){const u=safeUrl(cfg.logoUrl);if(u)document.querySelectorAll(".brand").forEach(b=>{let img=b.querySelector(".owner-logo");if(!img){img=document.createElement("img");img.className="owner-logo";img.alt="";b.prepend(img)}img.src=u;b.classList.add("has-owner-logo")})}
    const contact=waUrl(cfg.whatsappNumber,cfg.whatsappMessage);
    if(contact)document.querySelectorAll("[data-contact]").forEach(a=>{a.href=contact;a.target="_blank";a.rel="noopener noreferrer";a.dataset.contactReady="1"});
    else if(cfg.contactUrl){const u=safeUrl(cfg.contactUrl);if(u)document.querySelectorAll("[data-contact]").forEach(a=>{a.href=u;a.target="_blank";a.rel="noopener noreferrer";a.dataset.contactReady="1"})}
    [["about-section","showAbout"],["offers-section","showOffers"],["faq-section","showFaq"]].forEach(([className,key])=>{if(cfg[key]===false)document.querySelectorAll("."+className).forEach(e=>e.hidden=true)});
  }
  function applyTortila(c){
    if(document.body?.dataset.siteId!=="tortila"||!c||typeof c!=="object")return;
    const set=(key,value)=>{const node=document.querySelector('[data-tortila="'+key+'"]');if(node&&typeof value==="string"){node.textContent=value;node.hidden=!value.trim()}};
    ["tagline","description","about","factoryInfo","qualityNote","address"].forEach(k=>set(k,c[k]||""));
    const grid=document.getElementById("tortila-product-grid");
    if(grid&&Array.isArray(c.products)&&c.products.length){
      grid.replaceChildren(...c.products.slice(0,10).map(item=>{
        const card=document.createElement("article");card.className="tortila-product-card";
        const photo=safeUrl(item.imageUrl||"");
        if(photo){const img=document.createElement("img");img.src=photo;img.alt=item.name||"Produk Tortila Pyramid";img.loading="lazy";card.append(img)}
        else {const mark=document.createElement("div");mark.className="tortila-product-mark";mark.textContent="TP";card.append(mark)}
        const category=document.createElement("p");category.className="product-category";const name=String(item.name||"Produk Tortila");category.textContent=name.toLowerCase().includes("pangsit")?"KULIT PANGSIT":name.toLowerCase().includes("dimsum")?"KULIT DIMSUM":"KULIT TORTILA";
        const title=document.createElement("h3");title.textContent=name;
        const detail=document.createElement("p");detail.textContent=[item.size,item.weight,item.packageInfo].filter(Boolean).join(" · ")||"Tanyakan spesifikasi dan kemasan.";
        const desc=document.createElement("p");desc.className="product-description";desc.textContent=item.description||"";
        const link=document.createElement("a");link.href="#kontak";link.textContent="Tanyakan produk ↗";
        card.append(category,title,detail);if(item.description)card.append(desc);card.append(link);return card;
      }));
    }
    const tags=document.getElementById("tortila-buyer-tags");if(tags&&Array.isArray(c.buyerSegments))tags.replaceChildren(...c.buyerSegments.slice(0,20).map(v=>{const tag=document.createElement("span");tag.textContent=v;return tag}));
    const areas=document.getElementById("tortila-area-tags");if(areas){areas.replaceChildren(...(Array.isArray(c.distributionAreas)?c.distributionAreas:[]).slice(0,40).map(v=>{const tag=document.createElement("span");tag.textContent=v;return tag}));areas.hidden=!areas.childElementCount}
    const gallery=document.getElementById("tortila-gallery"),videos=document.getElementById("tortila-videos"),section=document.querySelector(".tortila-gallery-section");
    const photos=(Array.isArray(c.galleryUrls)?c.galleryUrls:[]).map(safeUrl).filter(Boolean),clips=(Array.isArray(c.videoUrls)?c.videoUrls:[]).map(safeUrl).filter(Boolean);
    if(section)section.hidden=!photos.length&&!clips.length;
    if(gallery)gallery.replaceChildren(...photos.slice(0,24).map((url,i)=>{const img=document.createElement("img");img.src=url;img.alt="Galeri Tortila Pyramid "+(i+1);img.loading="lazy";return img}));
    if(videos)videos.replaceChildren(...clips.slice(0,12).map(url=>{const video=document.createElement("video");video.src=url;video.controls=true;video.playsInline=true;video.preload="metadata";return video}));
    const social=document.getElementById("tortila-socials");if(social){const links=[["Google Maps",c.mapsUrl],["Instagram",c.instagramUrl],["TikTok",c.tiktokUrl]].map(([label,url])=>{const safe=safeUrl(url||"");if(!safe)return null;const a=document.createElement("a");a.href=safe;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label+" ↗";return a}).filter(Boolean);social.replaceChildren(...links);social.hidden=!links.length}
  }
  function menu(){
    const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".site-nav");
    if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}))}
    const business=location.hostname.endsWith(".pyrai.net")&&location.hostname!=="pyrai.net";
    if(business)document.querySelectorAll('a[href="/"],a[href^="/#"]').forEach(a=>a.href="https://pyrai.net"+a.getAttribute("href"));
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)document.querySelectorAll("video[autoplay]").forEach(v=>v.pause());
    document.querySelectorAll("[data-contact]").forEach(a=>a.addEventListener("click",e=>{if(!a.dataset.contactReady){e.preventDefault();const box=document.getElementById("preview-toast");if(box){box.textContent="Nomor WhatsApp resmi belum diatur Owner.";box.classList.add("show");setTimeout(()=>box.classList.remove("show"),4000)}}}));
  }
  async function settings(){
    try{const r=await fetch("https://pyrai.net/api/settings",{cache:"no-store",mode:"cors"});if(!r.ok)return;const data=await r.json();apply(data.settings||{});applyTortila({...((defaults["tortila"]||{}).tortilaConfig||{}),...((data.settings||{}).tortila?.tortilaConfig||{})})}catch{}
  }
  document.addEventListener("DOMContentLoaded",()=>{menu();settings()});
})();
