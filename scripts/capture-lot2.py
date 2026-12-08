#!/usr/bin/env python3
"""Captures avant/après du lot 2 (PR #165) — sans fenêtre de consentement.

AVANT  = commit 5a429b7 (servi sur :4175) — couronne générique, images
         /crypto-logos/*.svg supprimées (liens morts), caractères Unicode
         dans le checkout.
APRÈS  = branche glm/refonte-complete (servi sur :4174) — VipEmblem exclusif,
         CryptoLogo vectoriels officiels, disposition horizontale.

L'API de paiement est mockée pour l'écran « récapitulatif » : aucun ordre réel,
aucun appel sortant vers le service de production.
Sortie : captures/lot2/{avant,apres}/ dans le dépôt (format JPEG léger).
"""
import json
import shutil
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

REPO = Path("/home/z/my-project/bttspredict")
CONSENT = json.dumps({
    "status": "accepted",
    "preferences": {"necessary": True, "analytics": True, "marketing": True},
    "timestamp": "2026-01-01T00:00:00.000Z",
})

ORDER = {
    "ok": True,
    "order": {
        "id": "ord_visual_check_0001", "receiptToken": "tok_visual",
        "plan": "gold", "asset": "USDT_TRC20", "network": "TRON (TRC20)",
        "amount": "10.00", "walletAddress": "TVisualCheckWalletAddress000000000",
        "expiresAt": int(time.time()) + 1800, "status": "awaiting_payment",
        "contactChannel": "telegram", "telegramUsername": "visualcheck",
        "whatsappPhone": None, "emailAddress": None,
        "paidUntil": None, "inviteLink": None, "whatsappChannelUrl": None,
    },
}

SETUPS = [
    ("avant", "http://localhost:4175"),
    ("apres", "http://localhost:4174"),
]


def open_checkout(page):
    page.locator(".vip-plans__card--gold .vip-plans__button").click()
    page.wait_for_selector(".vip-crypto-dialog", timeout=8000)
    page.wait_for_timeout(400)


def checkout_recap(page):
    open_checkout(page)
    page.fill(".vip-crypto-form input", "visualcheck")
    page.locator(".vip-crypto-form button").last.click()
    page.wait_for_selector(".vip-crypto-order", timeout=8000)
    page.wait_for_timeout(400)


# (nom, largeur, hauteur, plein écran, destination, action)
SHOTS = [
    ("nav-mobile-accueil", 390, 844, False, "/", None),
    ("nav-mobile-vip-actif", 390, 844, False, "/vip", None),
    ("vip-boutons-390", 390, 844, False, "/vip", None),
    ("vip-boutons-320", 320, 700, False, "/vip", None),
    ("checkout-selection-390", 390, 844, False, "/vip", open_checkout),
    ("checkout-recap-390", 390, 844, False, "/vip", checkout_recap),
    ("vip-desktop-1440", 1440, 900, False, "/vip", None),
]

with sync_playwright() as p:
    browser = p.chromium.launch()
    for label, base in SETUPS:
        outdir = REPO / "captures" / "lot2" / label
        if outdir.exists():
            shutil.rmtree(outdir)
        outdir.mkdir(parents=True)
        for name, w, h, full, dest, action in SHOTS:
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=2)
            page = ctx.new_page()
            page.add_init_script(f"try {{ localStorage.setItem('bttsbet_cookie_consent', '{CONSENT}') }} catch (e) {{}}")
            # Mock de l'API de paiement (aucun ordre réel créé)
            page.route("**/crypto/orders", lambda route: route.fulfill(
                status=200, content_type="application/json", body=json.dumps(ORDER)))
            page.goto(base + dest, wait_until="networkidle")
            page.wait_for_timeout(700)
            if action is not None:
                try:
                    action(page)
                except Exception as exc:
                    print(f"[{label}] {name}: action échouée ({exc.__class__.__name__}) — capture de l'état courant")
            page.screenshot(path=str(outdir / f"{name}.jpg"), quality=72, type="jpeg", full_page=full)
            print(f"[{label}] {name}.jpg")
            ctx.close()
    browser.close()

print("\nCaptures avant/après écrites dans captures/lot2/")
