from playwright.sync_api import sync_playwright, expect
import re

def run_verification(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    # Base URL of the running Vite dev server
    base_url = "http://localhost:5173"

    # Verify Login Page
    print("Navigating to Login Page...")
    page.goto(f"{base_url}/login")
    # Use a more flexible text selector
    expect(page.get_by_text(re.compile("مرحباً بك في حاضر"))).to_be_visible()
    page.screenshot(path="jules-scratch/verification/login_page.png")
    print("Login Page screenshot captured.")

    # Verify Dashboard Page
    print("Navigating to Dashboard Page...")
    page.goto(f"{base_url}/dashboard")
    expect(page.get_by_role("heading", name="نظرة عامة")).to_be_visible()
    page.screenshot(path="jules-scratch/verification/dashboard_page.png")
    print("Dashboard Page screenshot captured.")

    browser.close()

with sync_playwright() as playwright:
    run_verification(playwright)
