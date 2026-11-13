const ASSETS=__ASSETS__;
const TYPES={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".jpg":"image/jpeg",".mp4":"video/mp4",".webm":"video/webm",".svg":"image/svg+xml"};
async function route(request,env){
  const url=new URL(request.url);
  if(url.pathname.startsWith("/api/admin/")){
    if(!env.PYRAI_BACKEND_TOKEN)return Response.json({error:"Koneksi penyimpanan pusat belum disiapkan."},{status:503});
    const target="https://pyrai.net"+url.pathname+url.search;
    const headers=new Headers(request.headers);headers.set("authorization","Bearer "+env.PYRAI_BACKEND_TOKEN);headers.delete("host");
    const upstream=await fetch(target,{method:request.method,headers,body:["GET","HEAD"].includes(request.method)?undefined:request.body,redirect:"manual"});
    return new Response(upstream.body,{status:upstream.status,headers:upstream.headers});
  }
  let path=decodeURIComponent(url.pathname);if(path.endsWith("/"))path+="index.html";
  const item=ASSETS[path];if(!item)return new Response("Halaman tidak ditemukan",{status:404});
  const bytes=Uint8Array.from(atob(item.data),c=>c.charCodeAt(0));
  const revalidate=/\.(?:html|js|css|json|webmanifest)$/.test(path);
  return new Response(bytes,{headers:{"content-type":item.type,"cache-control":revalidate?"no-store":"public, max-age=3600","x-content-type-options":"nosniff"}});
}
export default {async fetch(request,env){try{return await route(request,env)}catch{return Response.json({error:"Koneksi server gagal."},{status:502})}}};
