"""Run with Python Playwright against an isolated build or the local guide.html."""
import os
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as runtime:
    browser = runtime.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 1280):
        page = browser.new_page(viewport={"width": width, "height": 650})
        page.goto(sys.argv[1], wait_until="domcontentloaded")
        guide = page.locator("local-help")
        assert guide.locator(".open").inner_text().strip() == "Koffi"
        guide.locator(".open").click()
        assert guide.locator("header svg").is_visible()
        rect = guide.locator("section").bounding_box()
        assert rect["x"] >= 0 and rect["x"] + rect["width"] <= width
        field = guide.locator("input")
        for index in range(3):
            button = guide.locator("nav button").nth(index)
            label = button.inner_text()
            button.click()
            assert guide.locator("output b").inner_text() == label
            field.fill("xyzzy")
            field.press("Enter")
            assert "préciser" in guide.locator("output").inner_text()
            field.fill(label)
            field.press("Enter")
            assert guide.locator("output b").inner_text() == label
        field.press("Escape")
        assert guide.locator("section").is_hidden()
        page.close()
    browser.close()
