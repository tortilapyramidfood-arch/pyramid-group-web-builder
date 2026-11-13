from pathlib import Path
import base64, hashlib, json, re, shutil, mimetypes
root=Path(__file__).resolve().parents[1]
dist=root/"dist"
def out_is_generated(path, dist):
    return (dist / "server") in path.parents

# Give executable/style assets content-based URLs so browsers never combine
# HTML from a new release with JS/CSS cached from an older release.
index_path=dist/"index.html"
html=index_path.read_text()
for name in ("site.css", "settings-defaults.js", "site.js", "pwa-install.js"):
    asset=dist/"assets"/name
    version=hashlib.sha256(asset.read_bytes()).hexdigest()[:12]
    ref=f"/assets/{name}"
    html=re.sub(re.escape(ref)+r"(?:\?v=[^\"']*)?",f"{ref}?v={version}",html)
index_path.write_text(html)
assets={}
for path in sorted(dist.rglob("*")):
    # Never embed the generated Worker bundle into itself on a rebuild.
    if not path.is_file() or ".openai" in path.parts or out_is_generated(path, dist): continue
    rel="/"+path.relative_to(dist).as_posix()
    mime=mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    if mime=="text/html": mime+="; charset=utf-8"
    if mime in ("text/css","text/javascript","application/json","application/xml","text/plain"): mime+="; charset=utf-8"
    assets[rel]={"type":mime,"data":base64.b64encode(path.read_bytes()).decode("ascii")}
entry=(root/"worker/index.js").read_text().replace("__ASSETS__",json.dumps(assets,separators=(",",":")))
out=dist/"server";out.mkdir(exist_ok=True);(out/"index.js").write_text(entry)
meta=dist/".openai";meta.mkdir(exist_ok=True);shutil.copy2(root/".openai/hosting.json",meta/"hosting.json")
print(f"Bundled {len(assets)} Owner panel assets into Worker.")
