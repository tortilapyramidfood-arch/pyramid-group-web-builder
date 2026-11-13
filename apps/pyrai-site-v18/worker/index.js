const ASSETS = __ASSETS__;
const TYPES = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".webp":"image/webp",".avif":"image/avif",".mp4":"video/mp4",".webm":"video/webm",".svg":"image/svg+xml",".xml":"application/xml; charset=utf-8",".txt":"text/plain; charset=utf-8"};
const KEY = "cms/site-settings.json";
const SCALEV_KEY = "integrations/scalev.json";
const WEBSITE_SERVICE_KEY = "cms/website-design-service-settings.json";
const allowOrigin = origin => /^https:\/\/(?:[a-z0-9-]+\.)?pyrai\.net$/i.test(origin || "") ? origin : "";
const json = (data, status=200, origin="") => new Response(JSON.stringify(data), {status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...(origin?{"access-control-allow-origin":origin,"vary":"Origin"}:{})}});
const same = (a,b) => { if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let x=0;for(let i=0;i<a.length;i++)x|=a.charCodeAt(i)^b.charCodeAt(i);return x===0 };
function extFor(type){return ({ "image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/avif":"avif","video/mp4":"mp4","video/webm":"webm" })[type]||""}
function validSettings(data){
  const sites=new Set(["home","tortila","villa","frozen","rental","commerce","ef","webai"]);
  const keys=new Set(["title","lead","ctaLabel","accent","contactUrl","seoTitle","seoDescription","videoUrl","paymentGateway","whatsappNumber","whatsappMessage","heroLayout","heroHeight","backgroundColor","textColor","heroImageUrl","backgroundImageUrl","logoUrl","heroPosition","headerStyle","heroMediaMode","showAbout","showOffers","showFaq","villaConfig","tortilaConfig"]);
  const villaKeys=new Set(["tagline","description","about","location","mapsUrl","instagramUrl","tiktokUrl","checkIn","checkOut","maxStayNights","maxCapacity","googleRating","googleReviews","nearby","amenities","galleryUrls","videoUrls","types","dpPercent"]);
  const typeKeys=new Set(["name","capacity","bedrooms","bathrooms","price","bookable","features","scalevProductId","dpPercent"]);
  const stringList=(v,max=40)=>Array.isArray(v)&&v.length<=max&&v.every(x=>typeof x==="string"&&x.length<=1000);
  const tortilaKeys=new Set(["tagline","description","about","factoryInfo","qualityNote","address","mapsUrl","instagramUrl","tiktokUrl","distributionAreas","buyerSegments","galleryUrls","videoUrls","products"]);
  const productKeys=new Set(["name","size","packageInfo","weight","description","imageUrl","scalevProductId","scalevVariantId"]);
  const validTortila=v=>{
    if(!v||typeof v!=="object"||Array.isArray(v)||Object.keys(v).some(k=>!tortilaKeys.has(k)))return false;
    for(const [k,x] of Object.entries(v)){
      if(["distributionAreas","buyerSegments","galleryUrls","videoUrls"].includes(k)){if(!stringList(x,40))return false;continue}
      if(k==="products"){if(!Array.isArray(x)||x.length>10||!x.every(item=>item&&typeof item==="object"&&!Array.isArray(item)&&Object.keys(item).every(q=>productKeys.has(q))&&Object.values(item).every(y=>typeof y==="string"&&y.length<=2000)))return false;continue}
      if(typeof x!=="string"||x.length>5000)return false;
    }
    return true;
  };
  const validVilla=v=>{
    if(!v||typeof v!=="object"||Array.isArray(v)||Object.keys(v).some(k=>!villaKeys.has(k)))return false;
    for(const [k,x] of Object.entries(v)){
      if(["nearby","amenities","galleryUrls","videoUrls"].includes(k)){if(!stringList(x))return false;continue}
      if(k==="types"){
        if(!Array.isArray(x)||x.length>8||!x.every(t=>t&&typeof t==="object"&&!Array.isArray(t)&&Object.keys(t).every(q=>typeKeys.has(q))&&Object.entries(t).every(([q,y])=>q==="bookable"?typeof y==="boolean":q==="features"?stringList(y,30):q==="capacity"||q==="bedrooms"||q==="bathrooms"||q==="price"||q==="dpPercent"?typeof y==="number"&&Number.isFinite(y)&&y>=0&&y<=100000000:typeof y==="string"&&y.length<=2000)))return false;continue
      }
      if(k==="dpPercent"||k==="googleRating"||k==="googleReviews"||k==="maxStayNights"||k==="maxCapacity"){if(typeof x!=="number"||!Number.isFinite(x)||x<0||x>(k==="dpPercent"?100:1000000))return false;continue}
      if(typeof x!=="string"||x.length>5000)return false;
    }
    return true;
  };
  if(!data||typeof data!=="object"||Array.isArray(data))return false;
  for(const [id,entry] of Object.entries(data)){
    if(!sites.has(id)||!entry||typeof entry!=="object"||Array.isArray(entry))return false;
    if(Object.keys(entry).some(key=>!keys.has(key)))return false;
    for(const [key,value] of Object.entries(entry)){if(key==="villaConfig"){if(!validVilla(value))return false;continue}if(key==="tortilaConfig"){if(!validTortila(value))return false;continue}if(!(typeof value==="string"&&value.length<=5000)&&typeof value!=="boolean"&&typeof value!=="number")return false}
  }
  return true;
}
async function readSettings(env){const o=await env.BUCKET.get(KEY);if(!o)return {};try{return await o.json()}catch{return {}}}
async function readWebsiteServiceSettings(env){const o=await env.BUCKET.get(WEBSITE_SERVICE_KEY);if(!o)return {};try{return await o.json()}catch{return {}}}
function validWebsiteServiceSettings(data){
  if(!data||typeof data!=="object"||Array.isArray(data))return false;
  const top=new Set(["brand","serviceName","whatsappOfficial","heroHeadline","heroLead","primaryCta","accentColor","seoTitle","seoDescription","services","templates"]);
  if(Object.keys(data).some(k=>!top.has(k)))return false;
  for(const k of ["brand","serviceName","whatsappOfficial","heroHeadline","heroLead","primaryCta","seoTitle","seoDescription"]){if(data[k]!==undefined&&(typeof data[k]!=="string"||data[k].length>(k==="seoDescription"?200:k==="heroLead"?600:160)))return false}
  if(data.accentColor!==undefined&&(typeof data.accentColor!=="string"||!/^#[0-9a-f]{6}$/i.test(data.accentColor)))return false;
  if(data.whatsappOfficial!==undefined&&data.whatsappOfficial&&!/^[+\d\s().-]{8,30}$/.test(data.whatsappOfficial))return false;
  if(data.services!==undefined){const allow=new Set(["landing","umkm","company","catalog","shop","booking","custom"]);if(!Array.isArray(data.services)||data.services.length>7||data.services.some(x=>!x||typeof x!=="object"||Array.isArray(x)||Object.keys(x).some(k=>!new Set(["id","standard","premium"]).has(k))||!allow.has(x.id)||!Number.isSafeInteger(x.standard)||x.standard<0||x.standard>100000000||!(x.premium===null||Number.isSafeInteger(x.premium)&&x.premium>=0&&x.premium<=100000000)))return false}
  if(data.templates!==undefined){const allow=new Set(["service-preview","sales-dashboard","villa-booking","online-store","company-profile","product-catalog","catering-business","landing-umkm","creative-agency","ai-builder"]);if(!Array.isArray(data.templates)||data.templates.length>10||data.templates.some(x=>!x||typeof x!=="object"||Array.isArray(x)||Object.keys(x).some(k=>!new Set(["id","title","type","description","image","group"]).has(k))||!allow.has(x.id)||["title","type","description","image"].some(k=>typeof x[k]!=="string"||x[k].length>500)||!(["landing","store","system"].includes(x.group))||!( /^assets\/[a-z0-9-]+\.(?:webp|png|jpe?g|avif)$/i.test(x.image)||/^https:\/\/pyrai\.net\/media\/[a-f0-9-]{36}\.(?:jpg|png|webp|avif)$/i.test(x.image))))return false}
  return true;
}
function b64(bytes){let s="";for(const b of new Uint8Array(bytes))s+=String.fromCharCode(b);return btoa(s)}
function unb64(text){return Uint8Array.from(atob(text),c=>c.charCodeAt(0))}
async function scalevCryptoKey(env){if(!env.SCALEV_ENCRYPTION_KEY)throw new Error("Penyimpanan aman Scalev belum disiapkan.");return crypto.subtle.importKey("raw",new TextEncoder().encode(env.SCALEV_ENCRYPTION_KEY),"AES-GCM",false,["encrypt","decrypt"])}
async function encryptScalevToken(token,env){const iv=crypto.getRandomValues(new Uint8Array(12)),key=await scalevCryptoKey(env),cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(token));return {iv:b64(iv),cipher:b64(cipher),updatedAt:new Date().toISOString()}}
async function decryptScalevToken(env){const obj=await env.BUCKET.get(SCALEV_KEY);if(!obj)return null;const stored=await obj.json(),key=await scalevCryptoKey(env);const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(stored.iv)},key,unb64(stored.cipher));return new TextDecoder().decode(plain)}
async function scalevRequest(path,token){const response=await fetch("https://api.scalev.com/v3"+path,{headers:{authorization:"Bearer "+token,accept:"application/json"}});const body=await response.json().catch(()=>({}));if(!response.ok){const err=new Error(response.status===401?"Kunci Scalev tidak valid atau sudah kedaluwarsa.":response.status===403?"Izin API key belum mencakup akses yang dibutuhkan.":"Scalev menolak permintaan (HTTP "+response.status+").");err.status=response.status;throw err}return body}
async function serveMedia(path,env){
  const key=decodeURIComponent(path.slice(7));
  if(!/^[a-f0-9-]{36}\.(jpg|png|webp|avif|mp4|webm)$/i.test(key))return new Response("Not found",{status:404});
  const obj=await env.BUCKET.get("media/"+key);if(!obj)return new Response("Not found",{status:404});
  return new Response(obj.body,{headers:{"content-type":obj.httpMetadata?.contentType||"application/octet-stream","cache-control":"public, max-age=31536000, immutable","x-content-type-options":"nosniff"}});
}
async function route(request,env){
  const url=new URL(request.url),origin=allowOrigin(request.headers.get("origin"));
  if(request.method==="OPTIONS"&&url.pathname.startsWith("/api/"))return new Response(null,{status:204,headers:{"access-control-allow-origin":origin||"https://owner.pyrai.net","access-control-allow-methods":"GET,PUT,POST,OPTIONS","access-control-allow-headers":"content-type,authorization","access-control-max-age":"86400","vary":"Origin"}});
  if(url.pathname==="/api/settings"&&request.method==="GET"){
    try{return json({settings:await readSettings(env)},200,origin)}catch{return json({error:"Penyimpanan pusat belum siap."},503,origin)}
  }
  if(url.pathname==="/api/website-service/settings"&&request.method==="GET"){
    try{return json({settings:await readWebsiteServiceSettings(env)},200,origin)}catch{return json({error:"Pengaturan Website Design Service belum tersedia."},503,origin)}
  }
  if(url.pathname.startsWith("/api/admin/")){
    if(!env.PYRAI_BACKEND_TOKEN||!same(request.headers.get("authorization")||"","Bearer "+env.PYRAI_BACKEND_TOKEN))return json({error:"Tidak diizinkan."},401,origin);
    if(url.pathname==="/api/admin/scalev/status"&&request.method==="GET"){
      const obj=await env.BUCKET.get(SCALEV_KEY);return json({connected:!!obj,updatedAt:obj?.uploaded||null},200,origin);
    }
    if(url.pathname==="/api/admin/scalev/connect"&&request.method==="POST"){
      try{const body=await request.json(),token=String(body.apiKey||"").trim();if(!/^(rk|sk)_[A-Za-z0-9_-]{12,}$/.test(token))return json({error:"Masukkan API key Scalev yang valid (rk_ atau sk_)."},400,origin);
        await scalevRequest("/products/simplified?page_size=1",token);
        const encrypted=await encryptScalevToken(token,env);await env.BUCKET.put(SCALEV_KEY,JSON.stringify(encrypted),{httpMetadata:{contentType:"application/json; charset=utf-8"}});
        return json({connected:true},200,origin);
      }catch(e){return json({error:e.message||"Koneksi Scalev gagal."},e.status||500,origin)}
    }
    if(url.pathname==="/api/admin/scalev/disconnect"&&request.method==="POST"){
      await env.BUCKET.delete(SCALEV_KEY);return json({connected:false},200,origin);
    }
    if(url.pathname==="/api/admin/scalev/products"&&request.method==="GET"){
      try{const token=await decryptScalevToken(env);if(!token)return json({error:"Scalev belum dihubungkan."},409,origin);const q=new URLSearchParams();q.set("page_size","25");for(const k of ["search","next_cursor"])if(url.searchParams.has(k))q.set(k,url.searchParams.get(k).slice(0,300));const products=await scalevRequest("/products/simplified?"+q.toString(),token);return json({products},200,origin)}catch(e){return json({error:e.message||"Tidak dapat mengambil produk Scalev."},e.status||500,origin)}
    }
    if(url.pathname==="/api/admin/website-service/settings"&&(request.method==="GET"||request.method==="PUT")){
      try{
        if(request.method==="GET")return json({settings:await readWebsiteServiceSettings(env)},200,origin);
        const raw=await request.text();if(raw.length>300000)return json({error:"Data pengaturan terlalu besar."},413,origin);
        const data=JSON.parse(raw);if(!validWebsiteServiceSettings(data))return json({error:"Format pengaturan Website Design Service tidak valid."},400,origin);
        await env.BUCKET.put(WEBSITE_SERVICE_KEY,JSON.stringify(data),{httpMetadata:{contentType:"application/json; charset=utf-8"}});
        return json({settings:data,saved:true},200,origin);
      }catch{return json({error:"Gagal menyimpan pengaturan Website Design Service."},500,origin)}
    }
    if(url.pathname==="/api/admin/settings"&&(request.method==="GET"||request.method==="PUT")){
      try{
        if(request.method==="GET")return json({settings:await readSettings(env)},200,origin);
        const raw=await request.text();if(raw.length>250000)return json({error:"Data pengaturan terlalu besar."},413,origin);
        const data=JSON.parse(raw);if(!validSettings(data))return json({error:"Format pengaturan tidak valid."},400,origin);
        await env.BUCKET.put(KEY,JSON.stringify(data),{httpMetadata:{contentType:"application/json; charset=utf-8"}});
        return json({settings:data,saved:true},200,origin);
      }catch{return json({error:"Gagal menyimpan pengaturan pusat."},500,origin)}
    }
    if(url.pathname==="/api/admin/media"&&request.method==="POST"){
      try{
        const form=await request.formData(),file=form.get("file");if(!(file instanceof File))return json({error:"Pilih file foto atau video."},400,origin);
        const ext=extFor(file.type),limit=file.type.startsWith("video/")?80*1024*1024:15*1024*1024;
        if(!ext)return json({error:"Format yang didukung: JPG, PNG, WebP, AVIF, MP4, atau WebM."},415,origin);
        if(file.size<1||file.size>limit)return json({error:"Ukuran file melewati batas."},413,origin);
        const key=crypto.randomUUID()+"."+ext;await env.BUCKET.put("media/"+key,file.stream(),{httpMetadata:{contentType:file.type}});
        return json({url:"https://pyrai.net/media/"+key,contentType:file.type,size:file.size},201,origin);
      }catch{return json({error:"Unggah file gagal."},500,origin)}
    }
    return json({error:"Endpoint tidak ditemukan."},404,origin);
  }
  if(url.pathname.startsWith("/media/")&&request.method==="GET")return serveMedia(url.pathname,env);
  const host=url.hostname.toLowerCase();let path=decodeURIComponent(url.pathname);
  if(host==="buatwebsite.pyrai.net"){
    if(path==="/"||path==="/index.html")path="/rental/index.html";
    else if(!path.startsWith("/api/")&&!path.startsWith("/media/")&&!path.startsWith("/rental/"))path="/rental"+path;
  }else if((host==="pyramidvilla.pyrai.net"||host==="tortilapyramid.pyrai.net")&&(path==="/"||path==="/index.html")){path=host==="pyramidvilla.pyrai.net"?"/villa/index.html":"/tortila/index.html";}
  if(path.endsWith("/"))path+="index.html";if(path==="/index.html")path="/index.html";
  const asset=ASSETS[path];if(!asset)return new Response("Halaman tidak ditemukan",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  const bytes=Uint8Array.from(atob(asset.data),c=>c.charCodeAt(0));
  const headers={"content-type":asset.type,"x-content-type-options":"nosniff"};
  if(path.endsWith(".mp4")||path.endsWith(".webm"))headers["accept-ranges"]="bytes";
  if(path.endsWith(".html"))headers["cache-control"]="no-cache";else headers["cache-control"]="public, max-age=3600";
  const range=request.headers.get("range");
  if(range&&headers["accept-ranges"]){
    const match=/bytes=(\d*)-(\d*)/.exec(range);if(match){const start=Number(match[1]||0),end=Math.min(Number(match[2]||bytes.length-1),bytes.length-1);if(start<=end){headers["content-range"]=`bytes ${start}-${end}/${bytes.length}`;headers["content-length"]=String(end-start+1);return new Response(bytes.slice(start,end+1),{status:206,headers})}}
  }
  return new Response(bytes,{headers});
}
export default {async fetch(request,env){try{return await route(request,env)}catch{return new Response("Terjadi kesalahan server.",{status:500})}}};
