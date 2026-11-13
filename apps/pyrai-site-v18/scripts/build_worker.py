from pathlib import Path
import base64, json, shutil, mimetypes

root = Path(__file__).resolve().parents[1]
dist = root / "dist"
dist.mkdir(exist_ok=True)
assets = {}
for path in sorted(dist.rglob("*")):
    if not path.is_file() or path.name == "index.js" or ".openai" in path.parts:
        continue
    rel = "/" + path.relative_to(dist).as_posix()
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    if mime == "text/html": mime += "; charset=utf-8"
    if mime in ("text/css","text/javascript","application/json","application/xml","text/plain"): mime += "; charset=utf-8"
    assets[rel] = {"type": mime, "data": base64.b64encode(path.read_bytes()).decode("ascii")}
template = (root / "worker/index.js").read_text()
entry = template.replace("__ASSETS__", json.dumps(assets, separators=(",",":")))
out = dist / "server"
out.mkdir(exist_ok=True)
(out / "index.js").write_text(entry)
meta = dist / ".openai"
meta.mkdir(exist_ok=True)
shutil.copy2(root / ".openai/hosting.json", meta / "hosting.json")
print(f"Bundled {len(assets)} site assets into Worker.")
