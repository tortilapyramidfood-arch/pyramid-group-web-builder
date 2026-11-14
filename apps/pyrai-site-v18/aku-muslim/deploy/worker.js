/** Standalone route-only Worker. Never proxies or replaces PYRAI.NET API. */
export default {
  async fetch(request, env) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    }
    const url = new URL(request.url);
    if (url.pathname === "/aku-muslim") {
      return Response.redirect(url.origin + "/aku-muslim/", 308);
    }
    if (!/^\/aku-muslim\/(?:|index\.html|styles\.css|app\.js)$/.test(url.pathname)) {
      return new Response("Not found", { status: 404 });
    }
    const upstream = await env.ASSETS.fetch(request);
    const headers = new Headers(upstream.headers);
    headers.set("x-content-type-options", "nosniff");
    headers.set("cache-control", url.pathname.endsWith(".css") || url.pathname.endsWith(".js")
      ? "public, max-age=3600" : "no-cache");
    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers
    });
  }
};
