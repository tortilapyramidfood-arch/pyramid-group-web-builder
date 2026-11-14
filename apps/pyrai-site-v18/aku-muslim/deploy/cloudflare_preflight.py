#!/usr/bin/env python3
"""Fail-closed route and health checks for AKU MUSLIM's isolated Worker release.

Requires the three GitHub Actions secrets. No secret values are logged.
"""
import json
import os
import sys
import time
import urllib.error
import urllib.request

WORKER = "pyrai-aku-muslim-landing"
DOMAIN = "pyrai.net"
ROUTES = {f"{DOMAIN}/aku-muslim", f"{DOMAIN}/aku-muslim/*"}
CLOUDFLARE_API = "https://api.cloudflare.com/client/v4"
PUBLIC_URL = "https://pyrai.net"


def fail(reason):
    raise SystemExit("DEPLOYMENT BLOCKED: " + reason)


def mandatory(name):
    value = os.environ.get(name, "").strip()
    if not value:
        fail(f"GitHub Actions secret {name} belum disetel.")
    return value


def get_api(path):
    token = mandatory("CLOUDFLARE_API_TOKEN")
    request = urllib.request.Request(
        CLOUDFLARE_API + path,
        headers={"Authorization": "Bearer " + token, "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(request, timeout=25) as response:
            payload = json.load(response)
    except urllib.error.HTTPError as exc:
        fail(f"Cloudflare API HTTP {exc.code}; periksa izin token. Tidak ada perubahan dibuat.")
    except Exception:
        fail("Gagal membaca Cloudflare API. Tidak ada perubahan dibuat.")
    if not payload.get("success"):
        fail("Cloudflare API menolak permintaan; periksa izin dan zone. Tidak ada perubahan dibuat.")
    return payload.get("result")


def verify_zone():
    zone_id = mandatory("CLOUDFLARE_ZONE_ID")
    account_id = mandatory("CLOUDFLARE_ACCOUNT_ID")
    zone = get_api("/zones/" + zone_id)
    if not isinstance(zone, dict) or zone.get("name") != DOMAIN:
        fail("Zone ID tidak menunjuk domain pyrai.net.")
    if (zone.get("account") or {}).get("id") != account_id:
        fail("Cloudflare Account ID tidak sesuai dengan zone pyrai.net.")
    if zone.get("status") != "active":
        fail("Cloudflare zone pyrai.net tidak aktif.")
    print("PASS: Cloudflare account dan zone pyrai.net cocok")
    return zone_id


def routes_list(zone_id):
    routes = get_api("/zones/" + zone_id + "/workers/routes")
    if not isinstance(routes, list):
        fail("Daftar Cloudflare Worker routes tidak dapat divalidasi.")
    return routes


def verify_routes(zone_id, require_deployed=False):
    routes = routes_list(zone_id)
    targets = {}
    for entry in routes:
        if not isinstance(entry, dict):
            fail("Format route Cloudflare tak dikenal.")
        pattern = entry.get("pattern", "")
        worker = entry.get("script")
        if pattern in ROUTES:
            if worker != WORKER and worker is not None:
                fail(f"Route {pattern} milik Worker lain. Jangan menimpa.")
            if require_deployed and worker != WORKER:
                fail(f"Route {pattern} belum menunjuk Worker AKU MUSLIM.")
            targets[pattern] = worker
        elif pattern.startswith(f"{DOMAIN}/aku-muslim"):
            fail(f"Ditemukan route lain yang tumpang tindih: {pattern}. Periksa manual.")
    if require_deployed and set(targets) != ROUTES:
        fail("Route khusus AKU MUSLIM belum lengkap di Cloudflare.")
    print("PASS: Route Worker utama tidak diubah; route AKU MUSLIM aman dari tabrakan")


def check_public(path, markers=(), attempts=1):
    for trial in range(attempts):
        try:
            req = urllib.request.Request(
                PUBLIC_URL + path,
                headers={"User-Agent": "PYRAI-Aku-Muslim-Production-Smoke-Test/1.0"},
            )
            with urllib.request.urlopen(req, timeout=25) as response:
                body = response.read(1024 * 1024).decode("utf-8", "replace")
                if response.status == 200 and all(item in body for item in markers):
                    print(f"PASS: {path} HTTP 200 dan konten terverifikasi")
                    return
        except Exception:
            pass
        if trial + 1 < attempts:
            time.sleep(4)
    fail(f"HTTP/isi halaman {path} tidak lolos pemeriksaan. Periksa route dan rollback jika dibutuhkan.")


def main():
    if len(sys.argv) != 2 or sys.argv[1] not in {"pre", "post"}:
        fail("Gunakan cloudflare_preflight.py pre atau post")
    stage = sys.argv[1]
    zone_id = verify_zone()
    verify_routes(zone_id, require_deployed=(stage == "post"))
    if stage == "pre":
        # Do not put unrelated parts of the production site at risk if it is unhealthy.
        check_public("/")
        check_public("/api/settings", markers=('"settings"',))
        print("GO: Aman melanjutkan rilis terbatas ke /aku-muslim/ saja")
    else:
        check_public("/aku-muslim/", markers=("AKU MUSLIM", "noindex,nofollow"), attempts=5)
        check_public("/aku-muslim/styles.css", markers=(".topbar"), attempts=5)
        check_public("/aku-muslim/app.js", markers=("renderCity",), attempts=5)
        check_public("/")
        check_public("/api/settings", markers=('"settings"',))
        print("PRODUCTION LIVE VERIFIED: Aku Muslim dan halaman/API PYRAI.NET tetap berfungsi")


if __name__ == "__main__":
    main()
