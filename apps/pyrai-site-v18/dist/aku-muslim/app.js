'use strict';
(() => {
const $ = id => document.getElementById(id);
const cities = {
 Jakarta:{label:'Jakarta, DKI Jakarta',times:['04:18','11:46','15:08','17:55','19:08']},
 Bandung:{label:'Bandung, Jawa Barat',times:['04:15','11:43','15:05','17:53','19:06']},
 Surabaya:{label:'Surabaya, Jawa Timur',times:['03:54','11:22','14:44','17:32','18:45']},
 Yogyakarta:{label:'Yogyakarta, DI Yogyakarta',times:['04:03','11:31','14:53','17:41','18:54']}
};
const names=['Subuh','Zuhur','Asar','Magrib','Isya'];
const verses=[
 {ref:'QS. Al-Insyirah: 5–6',arabic:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',latin:"Fa inna ma'al-'usri yusra. Inna ma'al-'usri yusra.",translation:'Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan itu ada kemudahan.'},
 {ref:'QS. Al-Baqarah: 286 (penggalan)',arabic:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',latin:"La yukallifullahu nafsan illa wus'aha.",translation:'Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.'},
 {ref:"QS. Ar-Ra'd: 28 (penggalan)",arabic:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',latin:"Ala bi dzikrillahi tatma'innul-qulub.",translation:'Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.'}
];
const surahs=[
 {no:1,name:'Al-Fatihah',verses:7,arabic:'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',translation:'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang. Segala puji bagi Allah, Tuhan seluruh alam.'},
 {no:18,name:'Al-Kahfi',verses:110,arabic:'الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا',translation:'Segala puji bagi Allah yang telah menurunkan Kitab (Al-Qur’an) kepada hamba-Nya dan Dia tidak menjadikannya bengkok.'},
 {no:67,name:'Al-Mulk',verses:30,arabic:'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',translation:'Mahasuci Allah yang menguasai kerajaan, dan Dia Mahakuasa atas segala sesuatu.'},
 {no:55,name:'Ar-Rahman',verses:78,arabic:'الرَّحْمَٰنُ ۝ عَلَّمَ الْقُرْآنَ ۝ خَلَقَ الْإِنسَانَ',translation:'(Allah) Yang Maha Pengasih, Yang telah mengajarkan Al-Qur’an. Dia menciptakan manusia.'}
];
const habitItems=[
 {id:'subuh',label:'Salat Subuh'},
 {id:'dzikir',label:'Dzikir pagi'},
 {id:'tilawah',label:'Tilawah Al-Qur’an'},
 {id:'zuhur',label:'Salat Zuhur'},
 {id:'sedekah',label:'Sedekah harian'}
];
const checked=new Set(['subuh','dzikir','tilawah']);
let verseIndex=0, selectedSurah=0, activeTab='quran', lastFocus=null;
const rupiah = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
function renderCity(){
 const name=$('city').value, info=cities[name]||cities.Jakarta;
 $('city-title').textContent=info.label;
 $('sample-city').textContent=name;
 $('phone-city').textContent=name;
 $('times').replaceChildren(...names.map((item,i)=>{
  const node=document.createElement('div');node.className='time';
  const label=document.createElement('small');label.textContent=item;
  const time=document.createElement('b');time.textContent=info.times[i];
  node.append(label,time);return node;
 }));
}
function renderVerse(){
 const v=verses[verseIndex];
 $('verse-ref').textContent=v.ref;
 $('verse-arabic').textContent=v.arabic;
 $('verse-latin').textContent=v.latin;
 $('verse-translation').textContent=v.translation;
}
function percent(){return Math.round(checked.size/habitItems.length*100);}
function renderHabits(){
 $('habit-pct').textContent=percent()+'%';
 $('habit-progress').style.width=percent()+'%';
 $('habit-list').replaceChildren(...habitItems.map(h=>{
  const lbl=document.createElement('label');lbl.className='check-item';
  const input=document.createElement('input');input.type='checkbox';input.checked=checked.has(h.id);input.dataset.habit=h.id;
  const span=document.createElement('span');span.textContent=h.label;
  lbl.append(input,span);return lbl;
 }));
 if(activeTab==='tracker')renderPhone();
}
function switchTab(tab){
 if(!['quran','tracker','zakat'].includes(tab))return;
 activeTab=tab;
 document.querySelectorAll('[data-tab]').forEach(el=>el.setAttribute('aria-selected',String(el.dataset.tab===tab)));
 document.querySelectorAll('[data-phone-tab]').forEach(el=>el.setAttribute('aria-current',String(el.dataset.phoneTab===tab)));
 renderPhone();
}
function renderPhone(){
 const box=$('phone-body');
 if(activeTab==='quran'){
  const s=surahs[selectedSurah];
  box.innerHTML='<h4>Surah Pilihan</h4><div class="surahs">'+surahs.map((item,i)=>'<button type="button" data-surah="'+i+'" aria-pressed="'+(i===selectedSurah)+'">#'+item.no+' · '+item.name+'<br><small>'+item.verses+' ayat</small></button>').join('')+'</div><div class="reader"><strong>QS. '+s.name+'</strong><p class="arabic" lang="ar">'+s.arabic+'</p><p>'+s.translation+'</p></div><small class="muted">Penggalan bacaan untuk simulasi tampilan.</small>';
 }else if(activeTab==='tracker'){
  const vals=[100,80,100,100,60,80,percent()],days=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
  box.innerHTML='<h4>Statistik Pekanan · Data contoh</h4><div class="bars">'+vals.map((v,i)=>'<div style="height:'+v+'%"><span>'+days[i]+'</span></div>').join('')+'</div><p style="font-size:12px;margin:36px 0 8px">Checklist hari ini: <strong>'+checked.size+'/'+habitItems.length+'</strong> disimulasikan selesai.</p><div class="progressbar"><span style="width:'+percent()+'%"></span></div><p style="font-size:11px">Data pekanan adalah ilustrasi. Checklist dapat diubah di bagian Fitur.</p>';
 }else{
  box.innerHTML='<h4>Kalkulator Zakat · Simulasi</h4><div class="form-grid"><label>Penghasilan Bulanan (Rp)<input id="income" type="number" min="0" step="100000" value="12500000" inputmode="numeric"></label><label>Bonus / Penghasilan Lain (Rp)<input id="other-income" type="number" min="0" step="100000" value="1500000" inputmode="numeric"></label><label>Nisab Bulanan dari Rujukan Resmi (Rp)<input id="nishab" type="number" min="0" step="100000" placeholder="Isi setelah verifikasi" inputmode="numeric"></label></div><div class="zakat-result"><small>Estimasi 2,5% dari penghasilan</small><strong id="zakat-value"></strong><small id="zakat-status"></small></div><p style="font-size:10px;margin-top:10px">Hanya simulasi. Kewajiban zakat bergantung pada nisab dan ketentuan resmi yang berlaku.</p>';
  ['income','other-income','nishab'].forEach(id=>$(id).addEventListener('input',calcZakat));
  calcZakat();
 }
}
function safeAmount(id){
 const value=Number($(id)?.value||0);
 return Number.isFinite(value) && value>=0?Math.min(value,1e15):0;
}
function calcZakat(){
 const gross=safeAmount('income')+safeAmount('other-income');
 const nisab=safeAmount('nishab');
 $('zakat-value').textContent=rupiah(Math.round(gross*.025));
 $('zakat-status').textContent=nisab>0?(gross>=nisab?'Nilai penghasilan memenuhi ambang nisab yang Anda masukkan.':'Nilai penghasilan di bawah ambang nisab yang Anda masukkan.'):'Isi nisab resmi untuk membandingkan ambang penghasilan.';
}
function openModal(){
 lastFocus=document.activeElement;
 $('status-modal').classList.add('open');$('status-modal').setAttribute('aria-hidden','false');
 $('modal-close').focus();
}
function closeModal(){
 $('status-modal').classList.remove('open');$('status-modal').setAttribute('aria-hidden','true');
 if(lastFocus?.focus)lastFocus.focus();
}
$('city').addEventListener('change',renderCity);
$('verse-prev').addEventListener('click',()=>{verseIndex=(verseIndex+verses.length-1)%verses.length;renderVerse();});
$('verse-next').addEventListener('click',()=>{verseIndex=(verseIndex+1)%verses.length;renderVerse();});
$('tajwid-toggle').addEventListener('click',()=>{
 const enabled=$('tajwid-toggle').getAttribute('aria-pressed')!=='true';
 $('tajwid-toggle').setAttribute('aria-pressed',String(enabled));
 $('tajwid-toggle').textContent='Tajwid: '+(enabled?'Aktif':'Nonaktif');
 $('tajwid-box').classList.toggle('on',enabled);
});
$('habit-list').addEventListener('change',e=>{
 const id=e.target?.dataset?.habit;
 if(!id)return;
 if(e.target.checked)checked.add(id);else checked.delete(id);
 renderHabits();
});
document.querySelectorAll('[data-tab]').forEach(el=>el.addEventListener('click',()=>switchTab(el.dataset.tab)));
document.querySelectorAll('[data-phone-tab]').forEach(el=>el.addEventListener('click',()=>switchTab(el.dataset.phoneTab)));
$('phone-body').addEventListener('click',e=>{
 const target=e.target.closest('button[data-surah]');
 if(target){selectedSurah=Number(target.dataset.surah);renderPhone();}
});
$('go-zakat').addEventListener('click',()=>{switchTab('zakat');$('demo').scrollIntoView({behavior:'smooth'});});
$('theme').addEventListener('click',()=>{
 const on=document.body.classList.toggle('dark');
 $('theme').setAttribute('aria-pressed',String(on));
 $('theme').setAttribute('aria-label',on?'Aktifkan mode terang':'Aktifkan mode gelap');
 $('theme').textContent=on?'☀':'☾';
});
$('menu').addEventListener('click',()=>{
 const open=$('mobile-nav').classList.toggle('open');
 $('menu').setAttribute('aria-expanded',String(open));
 $('menu').textContent=open?'×':'☰';
});
$('mobile-nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('mobile-nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');$('menu').textContent='☰';}));
document.querySelectorAll('.open-modal').forEach(el=>el.addEventListener('click',openModal));
$('modal-close').addEventListener('click',closeModal);
$('modal-ok').addEventListener('click',closeModal);
$('status-modal').addEventListener('click',e=>{if(e.target===$('status-modal'))closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('status-modal').classList.contains('open'))closeModal();});
renderCity();renderVerse();renderHabits();switchTab('quran');
})();