"""Package only the AKU MUSLIM landing as an isolated Cloudflare Worker release."""
from pathlib import Path
import shutil
import zipfile

DEPLOY = Path(__file__).resolve().parent
LANDING = DEPLOY.parent
TARGET = DEPLOY / "release"
PUBLIC = TARGET / "public"
PUBLIC.mkdir(parents=True, exist_ok=True)
for filename in ("index.html", "styles.css", "app.js"):
    src = LANDING / filename
    if not src.is_file():
        raise SystemExit(f"Missing landing source: {src}")
    shutil.copy2(src, PUBLIC / filename)
for filename in ("worker.js", "wrangler.toml", "README.md"):
    shutil.copy2(DEPLOY / filename, TARGET / filename)

zipfile_path = DEPLOY / "aku-muslim-cloudflare-route-release.zip"
with zipfile.ZipFile(zipfile_path, "w", compression=zipfile.ZIP_DEFLATED) as z:
    for file in sorted(TARGET.rglob("*")):
        if file.is_file():
            z.write(file, file.relative_to(TARGET).as_posix())
print(f"Cloudflare isolated Worker package ready: {zipfile_path}")
