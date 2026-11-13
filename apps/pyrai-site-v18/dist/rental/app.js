(() => {
  'use strict';
  let cfg = JSON.parse(JSON.stringify(window.WDS_CONFIG||{}));
  if (!cfg) throw new Error('Missing config.js');
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => [...scope.querySelectorAll(sel)];
  const rupiah = n => 'Rp' + Number(n || 0).toLocaleString('id-ID');
  const serviceById = id => cfg.services.find(s => s.id === id);
  const pendingQuotes = new Set();
  let selectedGallery = 0;
  let activeGalleryEntries = cfg.templates.slice();
  let currentEstimateText = '';
  let toastTimeout;
  const e = val => String(val).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const toast = msg => {
    const node = $('#toast'); node.textContent = msg; node.classList.add('visible');
    clearTimeout(toastTimeout); toastTimeout = setTimeout(() => node.classList.remove('visible'), 3600);
  };
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); toast('Teks berhasil disalin.'); }
    catch {
      const temp = document.createElement('textarea'); temp.value = text; temp.setAttribute('readonly',''); temp.style.position='fixed'; temp.style.opacity='0'; document.body.append(temp);
      temp.select(); const ok = document.execCommand('copy'); temp.remove();
      toast(ok ? 'Teks berhasil disalin.' : 'Pilih teks dan salin secara manual.');
    }
  }
  function renderServices(filter='all') {
    $('#service-cards').innerHTML = cfg.services.filter(s => filter==='all' || s.group===filter).map(s => {
      const isCustom = s.premium===null;
      const displayedPrice = isCustom ? `Mulai ${rupiah(s.standard)}` : `${rupiah(s.standard)} <span class="price-range">– ${rupiah(s.premium)}</span>`;
      return `<article class="service-card ${s.recommended?'featured':''}" data-service-card="${s.id}">
        <div class="service-top"><span class="service-icon" aria-hidden="true">${s.icon}</span>${s.tag?`<span class="service-tag">${e(s.tag)}</span>`:''}</div>
        <h3>${e(s.name)}</h3><p class="service-desc">${e(s.description)}</p>
        <span class="from">${isCustom?'Mulai dari':'Harga pembuatan'}</span><div class="service-price">${displayedPrice}</div>
        <div class="service-meta"><span>${e(s.pages)}</span><span>${e(s.items)}</span></div>
        <ul class="service-feature-list">${s.features.slice(0,5).map(f=>`<li>${e(f)}</li>`).join('')}</ul>
        <details class="service-details"><summary>Lihat semua fasilitas & varian</summary>
          <ul class="service-feature-list">${s.features.slice(5).map(f=>`<li>${e(f)}</li>`).join('')}</ul>
          <div class="tier-block"><strong>${isCustom?'Skala proyek':'Standar — '+rupiah(s.standard)}</strong>${e(s.standardScope)}</div>
          ${!isCustom?`<div class="tier-block"><strong>Premium — ${rupiah(s.premium)}</strong>${e(s.premiumScope)}</div>`:''}
        </details><div class="service-actions"><button type="button" class="btn btn-primary" data-order-service="${s.id}">${isCustom?'Minta Penawaran ↗':'Pilih Paket ↗'}</button></div>
      </article>`;
    }).join('');
  }
  function renderAddons() {
    $('#addons-grid').innerHTML = cfg.addons.map(a => `<article class="addon-card"><span aria-hidden="true">${a.icon}</span><strong>${e(a.name)}</strong><small>${e(a.range)}</small></article>`).join('');
    $('#calc-addons').innerHTML = cfg.addons.filter(a => !['extra-page','maintenance'].includes(a.id)).map(a => `<label class="calc-option"><input type="checkbox" value="${a.id}" data-addon><span>${e(a.name)}</span><small>${a.price===null?'Penawaran':'+ '+rupiah(a.price)}</small></label>`).join('');
  }
  function templateSrc(t) { return /^https:\/\/pyrai\.net\/media\/[a-f0-9-]+\.(?:jpg|png|webp|avif)$/i.test(t.image) ? t.image : 'assets/'+t.image; }
  function renderGallery(filter='all') {
    activeGalleryEntries = cfg.templates.filter(t=>filter==='all'||t.group===filter);
    $('#gallery-grid').innerHTML = activeGalleryEntries.map((t,i) => `<button class="gallery-card" type="button" data-gallery-index="${i}" aria-label="Perbesar referensi ${e(t.title)}"><div class="gallery-image-frame"><img loading="lazy" src="${e(templateSrc(t))}" alt="Referensi desain ${e(t.title)}: ${e(t.description)}" width="1080" height="820"><span class="gallery-eye">⤢ Lihat Desain</span></div><div class="gallery-caption"><span class="gallery-label">${e(t.type)}</span><h3>${e(t.title)}</h3><p>${e(t.description)}</p></div></button>`).join('');
  }
  function renderComparison() {
    const map = [
      ['Harga pembuatan',s => s.premium===null?'Mulai '+rupiah(s.standard):rupiah(s.standard)+' – '+rupiah(s.premium)],
      ['Jumlah halaman',s=>s.pages],['Produk / unit',s=>s.items],
      ['Desain responsif',()=> '✓'],['CMS / dashboard',s=>s.includes.cms],
      ['SEO dasar / on-page',s=>s.includes.seo],['Integrasi WhatsApp',s=>s.includes.wa],
      ['Form pelanggan',s=>s.includes.form],['Checkout online',s=>s.includes.checkout],
      ['Pengelolaan stok',s=>s.includes.stock],['Kalender booking',s=>s.includes.booking],
      ['Analitik',s=>s.includes.analytics],['Revisi',s=>s.revisions],
      ['Tingkat kustomisasi',s=>s.includes.custom],['Garansi bug',()=>cfg.bugWarrantyDaysProposal+' hari (usulan)']
    ];
    const cls = value => value==='✓'?'yes':value==='—'?'no':value==='Opsional'?'optional':'';
    $('#comparison-table').innerHTML=`<thead><tr><th scope="col">Fasilitas</th>${cfg.services.map(s=>`<th scope="col">${e(s.name)}</th>`).join('')}</tr></thead><tbody>${map.map(([label,fn])=>`<tr><th scope="row">${e(label)}</th>${cfg.services.map(s=>{const val=fn(s);return `<td class="${cls(val)}">${e(val)}</td>`}).join('')}</tr>`).join('')}</tbody>`;
  }
  function renderInfo() {
    $('#timeline-grid').innerHTML=cfg.timeline.map((s,i)=>`<article class="timeline-item"><span class="timeline-number">${String(i+1).padStart(2,'0')}</span><div><h3>${e(s.title)}</h3><p>${e(s.desc)}</p></div></article>`).join('');
    $('#faq-list').innerHTML=cfg.faq.map(([q,a],i)=>`<details class="faq-item" ${i===0?'open':''}><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('');
    $('#terms-grid').innerHTML=cfg.terms.map((t,i)=>`<article class="term-card"><span class="term-number">${String(i+1).padStart(2,'0')} / KETENTUAN</span><h3>${e(t.title)}</h3><p>${e(t.description)}</p></article>`).join('');
    const whats = cfg.whatsappOfficial.replace(/\D/g, '');
    $('#contact-info').textContent = whats ? `WhatsApp layanan telah dikonfigurasi: +${whats}` : 'Nomor WhatsApp resmi belum dikonfigurasi. Ringkasan belum dikirim ke Owner; silakan salin dan kirim melalui kanal resmi setelah nomor dikonfigurasi.';
    $('#year').textContent=new Date().getFullYear();
  }
  function populateSelects() {
    const options=cfg.services.map(s=>`<option value="${s.id}">${e(s.name)}</option>`).join('');
    $('#calc-service').innerHTML=options; $('#order-service').innerHTML=options;
  }
  function syncTier(selectId,serviceId) {
    const s=serviceById(serviceId);
    const field=$(selectId);
    const option=$('option[value="premium"]',field);
    if (option) option.disabled = !s || s.premium===null;
    if (!s || s.premium===null) field.value='standard';
  }
  function calcState() {
    const s=serviceById($('#calc-service').value);
    if (!s) return null;
    const tier=$('#calc-tier').value;
    const base=(tier==='premium' && s.premium!==null) ? s.premium : s.standard;
    const pages=Math.max(0,Math.min(100,Number.parseInt($('#calc-extra-pages').value,10)||0));
    const pagePrice=150000*pages;
    const addons=$$('[data-addon]:checked').map(el=>cfg.addons.find(a=>a.id===el.value)).filter(Boolean);
    const addonTotal=addons.reduce((sum,a)=>sum+(a.price||0),0);
    pendingQuotes.clear();
    addons.filter(a=>a.price===null).forEach(a=>pendingQuotes.add(a.name));
    if ($('#calc-domain').value==='need')pendingQuotes.add('Domain baru');
    if ($('#calc-hosting').value==='need')pendingQuotes.add('Hosting');
    if ($('#calc-maintenance').value==='custom')pendingQuotes.add('Maintenance sesuai kebutuhan');
    if ($('#calc-integration').value!=='none')pendingQuotes.add($('#calc-integration').selectedOptions[0].textContent.split(' — ')[0]);
    if (s.id==='custom') pendingQuotes.add('Penentuan harga final proyek custom');
    const monthlyMaintenance=$('#calc-maintenance').value==='basic'?150000:0;
    return {s,tier,base,pages,pagePrice,addons,addonTotal,monthlyMaintenance,total:base+pagePrice+addonTotal,pending:[...pendingQuotes]};
  }
  function renderEstimate() {
    const st=calcState();if(!st)return;
    $('#calc-extra-pages').value=st.pages;
    $('#estimate-total').textContent=rupiah(st.total);
    const rows=[['Harga dasar — '+st.s.name+' '+(st.s.id==='custom'?'(mulai)':'('+ (st.tier==='standard'?'Standar':'Premium')+')'),st.base],
      ['Halaman tambahan ('+st.pages+')',st.pagePrice],
      ...st.addons.filter(a=>a.price!==null).map(a=>[a.name,a.price]),
      ['Subtotal estimasi',st.total]];
    $('#estimate-breakdown').innerHTML=rows.map(([name,cost],i)=>`<div class="estimate-row ${i===rows.length-1?'total':''}"><span>${e(name)}</span><span>${rupiah(cost)}</span></div>`).join('');
    $('#estimate-pending').textContent=[
      st.monthlyMaintenance?'Biaya terpisah: maintenance mulai '+rupiah(st.monthlyMaintenance)+'/bulan.':'',
      st.pending.length?'Dihitung dalam penawaran: '+st.pending.join(', ')+'.':'',
      'Angka memakai harga awal fitur tambahan; total final dapat lebih tinggi sesuai kompleksitas.'
    ].filter(Boolean).join(' ');
    currentEstimateText=[
      'ESTIMASI JASA WEBSITE — BuatWebsite',
      'Layanan: '+st.s.name,
      'Paket: '+(st.s.id==='custom'?'Penawaran custom':(st.tier==='standard'?'Standar':'Premium')),
      'Harga dasar: '+rupiah(st.base),
      `Halaman tambahan: ${st.pages} × ${rupiah(150000)} = ${rupiah(st.pagePrice)}`,
      'Fitur tambahan: '+(st.addons.length?st.addons.map(a=>a.name+(a.price?' ('+rupiah(a.price)+')':' (penawaran)')).join(', '):'Tidak ada'),
      'Subtotal estimasi pembuatan: '+rupiah(st.total),
      'Maintenance: '+($('#calc-maintenance').selectedOptions[0].textContent),
      'Domain: '+$('#calc-domain').selectedOptions[0].textContent,
      'Hosting: '+$('#calc-hosting').selectedOptions[0].textContent,
      'Integrasi: '+$('#calc-integration').selectedOptions[0].textContent,
      ...(st.pending.length?['Masih perlu penawaran: '+st.pending.join(', ')]:[]),
      'Estimasi bukan invoice. Penawaran final menunggu persetujuan.'
    ].join('\n');
    return st;
  }
  function setOrder(serviceId,tier) {
    const s=serviceById(serviceId);
    if(!s)return;
    $('#calc-service').value=s.id;$('#order-service').value=s.id;
    syncTier('#calc-tier',s.id);syncTier('#order-tier',s.id);
    if(tier && s.premium!==null){$('#calc-tier').value=tier;$('#order-tier').value=tier;}
    renderEstimate();
  }
  function openGallery(i) {
    selectedGallery=(i+activeGalleryEntries.length)%activeGalleryEntries.length;
    const t=activeGalleryEntries[selectedGallery];if(!t)return;
    $('#lightbox-image').src=templateSrc(t);
    $('#lightbox-image').alt='Referensi desain '+t.title;
    $('#lightbox-title').textContent=t.title;
    $('#lightbox-number').textContent=(selectedGallery+1)+' / '+activeGalleryEntries.length;
    $('#lightbox').hidden=false;document.body.classList.add('modal-open');$('#lightbox-close').focus();
  }
  let galleryTrigger=null;
  function closeGallery() {
    $('#lightbox').hidden=true;document.body.classList.remove('modal-open');
    if(galleryTrigger && document.contains(galleryTrigger))galleryTrigger.focus();
  }
  function bindNavigation() {
    $('#menu-toggle').addEventListener('click',()=>{
      const open=$('#mobile-nav').hidden;$('#mobile-nav').hidden=!open;$('#menu-toggle').setAttribute('aria-expanded',String(open));$('#menu-toggle').setAttribute('aria-label',open?'Tutup menu':'Buka menu');
    });
    $$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{
      $('#mobile-nav').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false');$('#menu-toggle').setAttribute('aria-label','Buka menu');
    }));
    document.addEventListener('keydown',ev=>{
      if(ev.key==='Escape'){
        if(!$('#lightbox').hidden)closeGallery();
        if(!$('#mobile-nav').hidden){$('#mobile-nav').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false');}
      }
      if(!$('#lightbox').hidden && ev.key==='ArrowRight')openGallery(selectedGallery+1);
      if(!$('#lightbox').hidden && ev.key==='ArrowLeft')openGallery(selectedGallery-1);
      if(!$('#lightbox').hidden && ev.key==='Tab'){
        const foc=$$('button', $('#lightbox'));
        if(ev.shiftKey && document.activeElement===foc[0]){ev.preventDefault();foc.at(-1).focus();}
        else if(!ev.shiftKey && document.activeElement===foc.at(-1)){ev.preventDefault();foc[0].focus();}
      }
    });
  }
  function bindGallery() {
    $('#gallery-grid').addEventListener('click',event=>{
      const button=event.target.closest('[data-gallery-index]');if(!button)return;
      galleryTrigger=button;openGallery(Number(button.dataset.galleryIndex));
    });
    $$('#gallery-filter button').forEach(button=>button.addEventListener('click',()=>{
      $$('#gallery-filter button').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
      renderGallery(button.dataset.galleryFilter);
    }));
    $('#lightbox-close').addEventListener('click',closeGallery);
    $('#lightbox').addEventListener('click',event=>{if(event.target.hasAttribute('data-close-lightbox'))closeGallery();});
    $('#lightbox-prev').addEventListener('click',()=>openGallery(selectedGallery-1));
    $('#lightbox-next').addEventListener('click',()=>openGallery(selectedGallery+1));
  }
  function bindServices() {
    $$('#service-tabs button').forEach(button=>button.addEventListener('click',()=>{
      $$('#service-tabs button').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
      renderServices(button.dataset.filter);
    }));
    $('#service-cards').addEventListener('click',ev=>{
      const btn=ev.target.closest('[data-order-service]');if(!btn)return;
      setOrder(btn.dataset.orderService);
      $('#pemesanan').scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
  function bindCalculator() {
    const selectIds=['calc-service','calc-tier','calc-domain','calc-hosting','calc-maintenance','calc-integration'];
    selectIds.forEach(id=>$('#'+id).addEventListener('change',()=>{
      if(id==='calc-service')syncTier('#calc-tier',$('#calc-service').value);
      renderEstimate();
    }));
    $('#calc-extra-pages').addEventListener('input',renderEstimate);
    $('#pages-minus').addEventListener('click',()=>{$('#calc-extra-pages').value=Math.max(0,(Number($('#calc-extra-pages').value)||0)-1);renderEstimate();});
    $('#pages-plus').addEventListener('click',()=>{$('#calc-extra-pages').value=Math.min(100,(Number($('#calc-extra-pages').value)||0)+1);renderEstimate();});
    $('#calc-addons').addEventListener('change',renderEstimate);
    $('#copy-estimate').addEventListener('click',()=>copyText(currentEstimateText));
    $('#use-estimate').addEventListener('click',()=>{
      const s=calcState();$('#order-service').value=s.s.id;syncTier('#order-tier',s.s.id);$('#order-tier').value=s.tier;
      $('#order-features').value=s.addons.map(a=>a.name).concat(s.pages?['Halaman tambahan: '+s.pages]:[],s.pending.map(a=>a+' (perlu penawaran)')).join(', ');
      $('#pemesanan').scrollIntoView({behavior:'smooth',block:'start'});
      toast('Paket dan fitur telah dimasukkan ke formulir.');
    });
    $('#order-service').addEventListener('change',()=>syncTier('#order-tier',$('#order-service').value));
  }
  function makeRequestSummary() {
    const val=id=>$('#'+id).value.trim();
    const s=serviceById(val('order-service'));
    const tier=val('order-tier');
    const price=s?(tier==='premium'&&s.premium!==null?s.premium:s.standard):null;
    return [
      'PERMINTAAN PENAWARAN JASA WEBSITE — BuatWebsite',
      'Nama: '+val('order-name'),
      'Bisnis: '+(val('order-business')||'-'),
      'WhatsApp: '+val('order-whatsapp'),
      'Email: '+val('order-email'),
      'Jenis website: '+(s?s.name:'-'),
      'Paket: '+(s&&s.premium===null?'Custom — minta penawaran':tier==='premium'?'Premium':'Standar'),
      'Harga dasar indikatif: '+(price!==null?rupiah(price):'-'),
      'Tujuan & kebutuhan: '+val('order-goal'),
      'Fitur tambahan: '+(val('order-features')||'-'),
      'Referensi: '+(val('order-reference')||'-'),
      'Punya domain: '+val('order-domain'),
      'Perlu hosting: '+val('order-hosting'),
      'Catatan: '+(val('order-notes')||'-'),
      '',
      'Status: DRAF / BELUM DIKIRIM',
      'Harga final, durasi, pembayaran DP dan integrasi menunggu penawaran resmi Owner.'
    ].join('\n');
  }
  function bindForm() {
    $('#order-form').addEventListener('submit',ev=>{
      ev.preventDefault();
      const needed=['order-name','order-whatsapp','order-email','order-service','order-goal'];
      needed.forEach(id=>$('#'+id).setAttribute('aria-invalid','false'));
      const missing=needed.find(id=>!$('#'+id).checkValidity());
      if(missing){const el=$('#'+missing);el.setAttribute('aria-invalid','true');
        $('#form-error').hidden=false;$('#form-error').textContent='Lengkapi kolom wajib dengan data yang valid terlebih dahulu.';el.focus();return;}
      const wa=$('#order-whatsapp').value.replace(/\D/g,'');
      if(!/^(?:08|628|\+?628)\d{8,12}$/.test(wa)){
        $('#form-error').hidden=false;$('#form-error').textContent='Nomor WhatsApp harus berupa nomor Indonesia yang valid, misalnya 08xxxxxxxxxx.';
        $('#order-whatsapp').setAttribute('aria-invalid','true');$('#order-whatsapp').focus();return;
      }
      if(!$('#order-consent').checked){$('#form-error').hidden=false;$('#form-error').textContent='Centang persetujuan untuk menyiapkan ringkasan.';$('#order-consent').focus();return;}
      $('#form-error').hidden=true;
      const summary=makeRequestSummary();
      $('#request-summary').value=summary;
      $('#request-result').hidden=false;
      const whats=cfg.whatsappOfficial.replace(/\D/g,'');
      const button=$('#send-whatsapp');
      if(whats){button.hidden=false;button.href='https://wa.me/'+whats+'?text='+encodeURIComponent(summary);}else{button.hidden=true;button.removeAttribute('href');}
      $('#request-feedback').textContent='Ringkasan belum dikirim atau disimpan pada server.';
      $('#request-result').scrollIntoView({behavior:'smooth',block:'nearest'});
      $('#request-result').focus({preventScroll:true});
    });
    $('#copy-request').addEventListener('click',()=>copyText($('#request-summary').value));
  }
  function mergeServiceSettings(overrides={}) {
    const allowed=['brand','serviceName','whatsappOfficial','heroHeadline','heroLead','primaryCta','accentColor','seoTitle','seoDescription'];
    for(const key of allowed)if(typeof overrides[key]==='string')cfg[key]=overrides[key];
    if(Array.isArray(overrides.services))cfg.services=cfg.services.map(base=>{const x=overrides.services.find(item=>item.id===base.id);return x?{...base,...x}:base});
    if(Array.isArray(overrides.templates))cfg.templates=cfg.templates.map(base=>{const x=overrides.templates.find(item=>item.id===base.id);return x?{...base,...x}:base});
    if(cfg.brand){$('#brand-name').textContent=cfg.brand;$('#footer-brand').textContent=cfg.brand;}
    if(cfg.serviceName)$('#service-name').textContent=cfg.serviceName;
    if(cfg.primaryCta)$('#primary-cta').textContent=cfg.primaryCta;
    if(cfg.heroLead)$('#hero-lead').textContent=cfg.heroLead;
    if(cfg.heroHeadline){const [first,second]=cfg.heroHeadline.split('|');$('#hero-title').textContent='';$('#hero-title').append(document.createTextNode((first||'').trim()+' '));const span=document.createElement('span');span.className='gradient-text';span.textContent=(second||'').trim();$('#hero-title').append(span);}
    if(cfg.accentColor&&/^#[0-9a-f]{6}$/i.test(cfg.accentColor)){document.documentElement.style.setProperty('--violet',cfg.accentColor);document.documentElement.style.setProperty('--violet-deep',cfg.accentColor);}
    if(cfg.seoTitle){document.title=cfg.seoTitle;$('#og-title').content=cfg.seoTitle;}
    if(cfg.seoDescription){$('#seo-description').content=cfg.seoDescription;$('#og-description').content=cfg.seoDescription;}
  }
  async function init() {
    try { const response=await fetch('/api/website-service/settings',{cache:'no-store'}); if(response.ok){const data=await response.json();mergeServiceSettings(data.settings||{});} } catch {}
    renderServices();renderGallery();renderAddons();renderComparison();renderInfo();populateSelects();
    syncTier('#calc-tier',$('#calc-service').value);syncTier('#order-tier',$('#order-service').value);
    bindNavigation();bindServices();bindGallery();bindCalculator();bindForm();renderEstimate();
    window.__WDS_TEST__={calcState,renderEstimate,setOrder}; // Read-only preview QA helpers, never payment.
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
