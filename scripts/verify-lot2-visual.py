#!/usr/bin/env python3
"""Vérification visuelle du lot 2 (PR #165) : emblème VIP, logos crypto,
disposition des boutons d'achat, RTL arabe, adaptation 320 px.

L'API de paiement est INTERCEPTÉE (mock) : aucun ordre réel n'est créé,
aucune requête ne part vers l'API de production.
Sortie : résultats PASS/FAIL dans la console + captures dans /tmp/lot2/.
"""
import json
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:4174"
OUT = Path("/tmp/lot2")
OUT.mkdir(parents=True, exist_ok=True)

CONSENT = json.dumps({
    "status": "accepted",
    "preferences": {"necessary": True, "analytics": True, "marketing": True},
    "timestamp": "2026-01-01T00:00:00.000Z",
})

results = []


def check(name, ok, detail=""):
    results.append((name, ok, detail))
    print(("PASS  " if ok else "FAIL  ") + name + ("  — " + detail if detail else ""))


def fresh_page(context, url):
    page = context.new_page()
    page.add_init_script(f"try {{ localStorage.setItem('bttsbet_cookie_consent', '{CONSENT}') }} catch (e) {{}}")
    page.goto(BASE + url, wait_until="networkidle")
    page.wait_for_timeout(600)
    return page


def overflow(page):
    return page.evaluate(
        "() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - document.documentElement.clientWidth"
    )


with sync_playwright() as p:
    browser = p.chromium.launch()

    # ─────────────────────────────────────────────────────────────
    # 1. Emblème VIP : état au repos (accueil) puis actif (/vip)
    # ─────────────────────────────────────────────────────────────
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    page = fresh_page(ctx, "/")
    tabs = page.locator(".bottomnav-tab")
    check("nav mobile : 4 onglets", tabs.count() == 4, f"{tabs.count()} onglets")
    vip_tab = page.locator(".bottomnav-tab--vip")
    check("onglet VIP porte l'emblème (pas une couronne)", vip_tab.locator("svg.vip-emblem").count() == 1)
    check("repos : rendu outline visible", vip_tab.locator(".vip-emblem__outline").is_visible())
    check("repos : rendu premium masqué", not vip_tab.locator(".vip-emblem__premium").is_visible())
    check("repos : pas d'or sur l'onglet VIP", "217, 184, 140" not in (vip_tab.evaluate("el => getComputedStyle(el).color") or ""))
    page.screenshot(path=str(OUT / "emblem-repos-accueil-390.png"))
    color = vip_tab.evaluate("el => getComputedStyle(el).color")
    check("onglet VIP suit la palette lavande", "183" in color, color)

    # Onglet VIP actif sur /vip
    page2 = fresh_page(ctx, "/vip")
    vip_tab2 = page2.locator(".bottomnav-tab--vip")
    check("actif : classe is-active présente", "is-active" in (vip_tab2.get_attribute("class") or ""))
    check("actif : rendu premium visible", vip_tab2.locator(".vip-emblem__premium").is_visible())
    check("actif : rendu outline masqué", not vip_tab2.locator(".vip-emblem__outline").is_visible())
    grad = vip_tab2.locator(".vip-emblem__premium linearGradient").first.get_attribute("id")
    check("premium : gradient lavande unique par instance", bool(grad) and "vip-emblem-g" in grad, str(grad))
    page2.screenshot(path=str(OUT / "emblem-actif-vip-390.png"))

    # ─────────────────────────────────────────────────────────────
    # 2. Boutons d'achat : logos horizontaux à côté du texte
    # ─────────────────────────────────────────────────────────────
    for width, tag in ((390, "390"), (320, "320")):
        pg = fresh_page(ctx, "/vip")
        pg.set_viewport_size({"width": width, "height": 800})
        pg.wait_for_timeout(400)
        ov = overflow(pg)
        check(f"/vip {tag}px : aucun débordement horizontal", ov <= 0, f"overflow={ov}px")
        for plan in ("--gold", "--diamond"):
            btn = pg.locator(f".vip-plans__card{plan} .vip-plans__button")
            marks = btn.locator(".vip-plans__crypto-marks")
            n_logos = btn.locator("svg.vip-plans__crypto-logo").count()
            check(f"bouton {plan[2:]} {tag}px : 5 logos vectoriels", n_logos == 5, f"{n_logos} logos")
            box = marks.bounding_box()
            # Rangée horizontale = hauteur ≈ un logo (22px + marges), jamais empilée (>40px)
            check(f"bouton {plan[2:]} {tag}px : rangée horizontale (h≈22-30px)", box and box["height"] <= 34,
                  f"h={box['height']:.0f}px" if box else "introuvable")
            bbox_btn = btn.bounding_box()
            check(f"bouton {plan[2:]} {tag}px : contenu sans chevauchement",
                  bbox_btn and bbox_btn["width"] <= (width - 32), f"w={bbox_btn['width']:.0f}px" if bbox_btn else "?")
        pg.screenshot(path=str(OUT / f"plans-boutons-{tag}.png"), full_page=False)
        pg.screenshot(path=str(OUT / f"vip-full-{tag}.png"), full_page=True)
        pg.close()

    # ─────────────────────────────────────────────────────────────
    # 3. Parcours checkout complet (API mockée) : sélection + récapitulatif
    # ─────────────────────────────────────────────────────────────
    order = {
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

    def mock_api(route):
        route.fulfill(status=200, content_type="application/json", body=json.dumps(order))

    page3 = fresh_page(ctx, "/vip")
    page3.route("**/crypto/orders", mock_api)
    page3.locator(".vip-plans__card--gold .vip-plans__button").click()
    page3.wait_for_selector(".vip-crypto-dialog", timeout=8000)
    dialog = page3.locator(".vip-crypto-dialog")
    assets = page3.locator(".vip-crypto-asset")
    check("checkout : 5 actifs proposés", assets.count() == 5, f"{assets.count()} actifs")
    n_svg = page3.locator(".vip-crypto-asset svg.vip-crypto-logo").count()
    check("checkout : chaque actif a un logo vectoriel", n_svg == 5, f"{n_svg} logos")
    # Couleurs officielles des marques dans les SVG rendus
    usdt_svg = assets.nth(0).locator("svg").inner_html()
    check("USDT : disque vert Tether #26A17B", "#26A17B" in usdt_svg)
    trx_svg = assets.nth(1).locator("svg").inner_html()
    check("TRX : rouge TRON #EF0027", "#EF0027" in trx_svg)
    btc_svg = assets.nth(2).locator("svg").inner_html()
    check("BTC : orange Bitcoin #F7931A", "#F7931A" in btc_svg)
    sol_svg = assets.nth(3).locator("svg").inner_html()
    check("SOL : gradient officiel #00FFA3→#DC1FFF", "#00FFA3" in sol_svg and "#DC1FFF" in sol_svg)
    doge_svg = assets.nth(4).locator("svg").inner_html()
    check("DOGE : doré Dogecoin #C2A633", "#C2A633" in doge_svg)
    page3.screenshot(path=str(OUT / "checkout-selection-390.png"))
    ov = overflow(page3)
    check("checkout 390px : aucun débordement", ov <= 0, f"overflow={ov}px")

    # Récapitulatif du paiement (ordre mocké)
    page3.fill(".vip-crypto-form input", "visualcheck")
    page3.locator(".vip-crypto-form > button[type=button], .vip-crypto-form button").last.click()
    page3.wait_for_selector(".vip-crypto-order", timeout=8000)
    amount = page3.locator(".vip-crypto-amount")
    check("récapitulatif : montant + logo vectoriel", amount.locator("svg.vip-crypto-logo").count() == 1)
    check("récapitulatif : adresse affichée", page3.locator(".vip-crypto-address code").inner_text() == "TVisualCheckWalletAddress000000000")
    page3.screenshot(path=str(OUT / "checkout-recap-390.png"))
    ov = overflow(page3)
    check("récapitulatif 390px : aucun débordement", ov <= 0, f"overflow={ov}px")
    page3.close()
    ctx.close()

    # ─────────────────────────────────────────────────────────────
    # 4. Desktop : emblème premium dans la barre + héros VIP
    # ─────────────────────────────────────────────────────────────
    ctxd = browser.new_context(viewport={"width": 1440, "height": 900})
    pd = fresh_page(ctxd, "/")
    topbar = pd.locator(".fi-topbar__vip")
    check("desktop : CTA VIP porte l'emblème actif", topbar.locator("svg.vip-emblem").count() == 1)
    check("desktop : emblème premium visible dans la barre", topbar.locator(".vip-emblem__premium").is_visible())
    pd.screenshot(path=str(OUT / "desktop-topbar-emblem.png"))
    pdv = fresh_page(ctxd, "/vip")
    hero = pdv.locator(".vip-plans__emblem-ring svg.vip-emblem")
    check("héros VIP : emblème premium 64px visible", hero.locator(".vip-emblem__premium").is_visible())
    w = hero.evaluate("el => el.getBoundingClientRect().width")
    check("héros VIP : taille 64px", 60 <= w <= 68, f"{w:.0f}px")
    pdv.screenshot(path=str(OUT / "desktop-vip-hero.png"))
    ctxd.close()

    # ─────────────────────────────────────────────────────────────
    # 5. RTL arabe : pages promo, sans débordement ni or
    # ─────────────────────────────────────────────────────────────
    ctxa = browser.new_context(viewport={"width": 390, "height": 844})
    for path in ("/ar/code-promo-1xbet", "/ar/bonus-888starz"):
        pa = fresh_page(ctxa, path)
        check(f"{path} : dir=rtl", pa.locator("html[dir=rtl]").count() == 1)
        ov = overflow(pa)
        check(f"{path} 390px : aucun débordement", ov <= 0, f"overflow={ov}px")
        gold = pa.evaluate("""() => {
            const els = [...document.querySelectorAll('.fi-topbar, .fi-desktop-links, .fi-topbar__vip')]
            return els.filter(el => {
                const c = getComputedStyle(el).color
                return /rgb\\((2[0-4]\\d|1[8-9]\\d),\\s*1[5-9]\\d,\\s*[0-9]\\d\\)/.test(c)
            }).length
        }""")
        check(f"{path} : pas de teinte or sur la navigation", gold == 0, f"{gold} éléments dorés")
        pa.screenshot(path=str(OUT / f"rtl-ar-{path.split('/')[-1]}-390.png"))
        pa.close()
    ctxa.close()

    # ─────────────────────────────────────────────────────────────
    # 6. Audit de débordement multi-viewports
    # ─────────────────────────────────────────────────────────────
    widths = [320, 360, 375, 390, 412, 430, 768, 1024, 1280, 1440]
    bad = []
    for path in ("/", "/vip", "/btts/predictions/today", "/match/aek-athens-vs-galatasaray-2026-12-08"):
        for w in widths:
            ctxw = browser.new_context(viewport={"width": w, "height": 900})
            pg = ctxw.new_page()
            pg.add_init_script(f"try {{ localStorage.setItem('bttsbet_cookie_consent', '{CONSENT}') }} catch (e) {{}}")
            try:
                pg.goto(BASE + path, wait_until="domcontentloaded", timeout=20000)
                pg.wait_for_timeout(500)
                ov = overflow(pg)
                if ov > 0:
                    bad.append(f"{path}@{w}px:+{ov}px")
            except Exception as exc:
                bad.append(f"{path}@{w}px:ERR {exc.__class__.__name__}")
            pg.close()
            ctxw.close()
    check("audit débordement 320→1440 sur 4 pages", not bad, "; ".join(bad[:8]) if bad else "0 débordement")
    browser.close()

fails = [r for r in results if not r[1]]
print(f"\n═══ RÉSULTAT : {len(results) - len(fails)}/{len(results)} PASS, {len(fails)} FAIL ═══")
raise SystemExit(1 if fails else 0)
