#!/usr/bin/env python3
"""AKU MUSLIM browser smoke tests. Tests local static build only, never Production."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import threading
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / "dist"
OUT = ROOT / "qa-artifacts"
OUT.mkdir(exist_ok=True)

def run():
    results = []
    handler = partial(SimpleHTTPRequestHandler, directory=str(DIST))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    port = server.server_address[1]
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--no-sandbox"])
        try:
            for width, height, label in ((1440, 900, "desktop"), (390, 844, "mobile")):
                page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.goto(f"http://127.0.0.1:{port}/", wait_until="load")
                assert page.get_by_text("AKU MUSLIM", exact=True).count() >= 1, "AKU MUSLIM homepage card missing"
                assert page.locator('a[href="/aku-muslim/"]').count() == 1, "Homepage card target incorrect"
                page.screenshot(path=str(OUT / f"home-{label}.png"), full_page=True)
                page.goto(f"http://127.0.0.1:{port}/aku-muslim/", wait_until="load")
                assert "AKU MUSLIM" in page.title()
                assert page.locator('meta[name="robots"]').get_attribute("content") == "noindex,nofollow"
                assert page.get_by_text("Sahabat Ibadah Setiap Hari").count() >= 1
                assert page.get_by_text("Data contoh", exact=True).count() == 1
                assert page.locator("#times .time").count() == 5
                assert page.locator("#verse-arabic").inner_text().strip()
                page.screenshot(path=str(OUT / f"aku-muslim-{label}.png"), full_page=True)
                assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 2"), f"Horizontal overflow at {width}px"
                page.locator("#city").select_option("Surabaya")
                assert "Surabaya" in page.locator("#city-title").inner_text()
                assert page.locator("#phone-city").inner_text() == "Surabaya"
                before = page.locator("#verse-ref").inner_text()
                page.locator("#verse-next").click()
                assert page.locator("#verse-ref").inner_text() != before
                page.locator("#tajwid-toggle").click()
                assert page.locator("#tajwid-toggle").get_attribute("aria-pressed") == "false"
                old = page.locator("#habit-pct").inner_text()
                page.locator('[data-habit="sedekah"]').check()
                assert page.locator("#habit-pct").inner_text() != old
                page.locator('[data-tab="zakat"]').click()
                page.locator("#income").fill("10000000")
                page.locator("#other-income").fill("0")
                assert "250.000" in page.locator("#zakat-value").inner_text()
                page.locator("#nishab").fill("9000000")
                assert "memenuhi" in page.locator("#zakat-status").inner_text()
                page.locator('[data-tab="quran"]').click()
                page.locator('[data-surah="2"]').click()
                assert "Al-Mulk" in page.locator(".reader").inner_text()
                page.locator("#theme").click()
                assert page.locator("body").evaluate("(e) => e.classList.contains('dark')")
                page.locator(".open-modal").first.click()
                assert page.locator("#status-modal").get_attribute("aria-hidden") == "false"
                page.locator("#modal-close").click()
                assert page.locator("#status-modal").get_attribute("aria-hidden") == "true"
                if width == 390:
                    page.locator("#menu").click()
                    assert page.locator("#menu").get_attribute("aria-expanded") == "true"
                results.append({"viewport": label, "width": width, "height": height, "status": "PASS"})
                page.close()
            assert not errors, f"Browser JavaScript errors: {errors}"
        finally:
            browser.close()
            server.shutdown()
    (OUT / "report.json").write_text(json.dumps({"results": results, "js_errors": errors}, indent=2))
    print("AKU MUSLIM browser QA PASSED:", results)

if __name__ == "__main__":
    run()
