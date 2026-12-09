#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genere .texte.txt / .liens.txt / .metadata.json pour les 4 pages collectees.
Ecrit UNIQUEMENT dans ce repertoire. Valeurs issues uniquement du HTML reel."""
import json, os, re, html as htmlmod
from datetime import datetime, timezone
from bs4 import BeautifulSoup

DIR = os.path.dirname(os.path.abspath(__file__))

SLUGS = [
    "m-melbet-promo",
    "chipy-melbet-bonus-codes",
    "dailysports-melbet-promo-code",
    "tribuna-melbet-bonuses",
]

META_CURL = {
    "m-melbet-promo": {"url_demandee": "https://m-melbet.com/en/promo",
                       "url_finale": "https://m-melbet.com/en/block",
                       "code_http": 203, "nombre_redirections": 1},
    "chipy-melbet-bonus-codes": {"url_demandee": "https://chipy.com/bonus-blog/casino/melbet-casino-bonus-codes",
                                 "url_finale": "https://chipy.com/bonus-blog/casino/melbet-casino-bonus-codes",
                                 "code_http": 200, "nombre_redirections": 0},
    "dailysports-melbet-promo-code": {"url_demandee": "https://dailysports.net/bonus/melbet/promo-code",
                                      "url_finale": "https://dailysports.net/bonus/melbet/promo-code",
                                      "code_http": 403, "nombre_redirections": 0},
    "tribuna-melbet-bonuses": {"url_demandee": "https://tribuna.com/en/casino/casino-reviews/melbet/bonuses",
                               "url_finale": "https://tribuna.com/en/casino/casino-reviews/melbet/bonuses",
                               "code_http": 403, "nombre_redirections": 0},
}

RAISONS = {
    "m-melbet-promo": "HTTP 203 avec redirection automatique vers https://m-melbet.com/en/block (page de blocage officielle Melbet, corps 2 868 o <20 Ko, aucun contenu promo). Retry webfetch (navigateur headless agent-browser) : confirmation de la meme redirection vers /en/block (titre 'MelBet') -> contenu inaccessible.",
    "chipy-melbet-bonus-codes": None,
    "dailysports-melbet-promo-code": "HTTP 403 Cloudflare, page 'Just a moment...' (corps 5 374 o <20 Ko, marqueur anti-bot 'Just a moment'). Retry webfetch (navigateur headless agent-browser) : challenge Cloudflare non resolu (titre toujours 'Just a moment...' apres 55 s, une 1re ouverture ayant redirige vers bing.com/search) -> aucun contenu recupere.",
    "tribuna-melbet-bonuses": "HTTP 403 Cloudflare, page 'Just a moment...' (corps 5 298 o <20 Ko, marqueur anti-bot 'Just a moment'). Retry webfetch (navigateur headless agent-browser) : challenge Cloudflare non resolu (titre toujours 'Just a moment...' apres 55 s) -> aucun contenu recupere.",
}

BIDI = ["\u2066", "\u2067", "\u2068", "\u2069", "\u200e", "\u200f", "\u00ad"]

def clean(t):
    if t is None:
        return None
    for b in BIDI:
        t = t.replace(b, "")
    t = htmlmod.unescape(t)
    return re.sub(r"\s+", " ", t).strip()

def mtime_utc(path):
    return datetime.fromtimestamp(os.path.getmtime(path), tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

def first_meta(soup, sel, attr="content"):
    t = soup.select_one(sel)
    if t is None:
        return None
    v = t.get(attr)
    return clean(v) if v else None

for slug in SLUGS:
    path = os.path.join(DIR, slug + ".html")
    raw = open(path, encoding="utf-8", errors="ignore").read()
    soup = BeautifulSoup(raw, "lxml")
    bloquee = RAISONS[slug] is not None
    methode = "curl+webfetch" if bloquee else "curl"
    date_collecte = mtime_utc(path)

    title = clean(soup.title.get_text()) if soup.title else None
    body_txt = ""
    for t in soup(["script", "style", "template"]):
        t.decompose()
    if soup.body:
        body_txt = clean(soup.body.get_text(" ", strip=True))
    n_mots = len(body_txt.split()) if body_txt else 0

    # liens
    soup_all = BeautifulSoup(raw, "lxml")
    internes, externes = [], []
    for a in soup_all.find_all("a", href=True):
        href = a["href"].strip()
        if href.startswith(("#", "mailto:", "tel:", "javascript:")):
            continue
        ancre = clean(a.get_text()) or ""
        dom = href.startswith("/") or "chipy.com" in href or "m-melbet.com" in href or "dailysports.net" in href or "tribuna.com" in href
        (internes if dom else externes).append({"href": href, "ancre": ancre})

    def uniq(lst, n):
        seen, out = set(), []
        for x in lst:
            k = (x["href"], x["ancre"])
            if k in seen:
                continue
            seen.add(k)
            out.append(x)
            if len(out) >= n:
                break
        return out

    def uniq_href(lst):
        seen, out = set(), []
        for x in lst:
            if x["href"] in seen:
                continue
            seen.add(x["href"])
            out.append(x)
        return out

    ui, ue = uniq_href(internes), uniq_href(externes)

    # images
    imgs = soup_all.find_all("img")
    img_ex = []
    for i in imgs[:10]:
        img_ex.append({
            "src": (i.get("src") or i.get("data-src") or "")[:120],
            "alt": (i.get("alt") or "").strip()[:100] or None,
            "dims": ("%sx%s" % (i.get("width"), i.get("height"))) if i.get("width") and i.get("height") else None,
        })

    # json-ld
    jlds = []
    for sc in soup_all.find_all("script", type="application/ld+json"):
        try:
            jlds.append(json.loads(sc.string or sc.get_text()))
        except Exception:
            pass
    jld_types = []
    for d in jlds:
        items = d if isinstance(d, list) else [d]
        for x in items:
            if isinstance(x, dict) and x.get("@type"):
                jld_types.append(x["@type"])

    if not bloquee and slug == "chipy-melbet-bonus-codes":
        # metas
        og_t = first_meta(soup_all, 'meta[property="og:title"]')
        og_d = first_meta(soup_all, 'meta[property="og:description"]')
        og_i = first_meta(soup_all, 'meta[property="og:image"]')
        tw = first_meta(soup_all, 'meta[name="twitter:card"]')
        robots = first_meta(soup_all, 'meta[name="robots"]')
        canonical = first_meta(soup_all, 'link[rel="canonical"]', "href")
        hreflang = [{"lang": l.get("hreflang"), "href": l.get("href")}
                    for l in soup_all.select('link[rel="alternate"][hreflang]')]
        h1 = [clean(x.get_text()) for x in soup_all.find_all("h1") if clean(x.get_text())]
        h2 = [clean(x.get_text()) for x in soup_all.find_all("h2") if clean(x.get_text())]
        h3 = [clean(x.get_text()) for x in soup_all.find_all("h3") if clean(x.get_text())]
        # FAQ : region apres le H2 FAQ
        q_list = []
        h2faq = next((x for x in soup_all.find_all("h2") if "FAQ" in x.get_text()), None)
        if h2faq and h2faq.parent:
            seg = clean(h2faq.parent.get_text(" ", strip=True))
            idx = seg.find("FAQs")
            seg = seg[idx + 5:]
            qs = re.findall(r"(?:Can|Does|How|Do|Is|Are|What|Why|Which)[^?]{5,200}\?", seg)
            for q in qs:
                if q not in q_list:
                    q_list.append(q)
        # CTAs
        ctas = []
        for a in soup_all.find_all("a", href=True):
            t = clean(a.get_text())
            cls = " ".join(a.get("class") or [])
            if "js-visit-button" in cls:
                loc = "bonus-box (offre)" if "bonus_visit" in (a.get("href") or "") else "page"
                ctas.append({"texte": t or "(bouton icone)", "type": "lien affilié /link/melbet-casino", "emplacement": loc})
        for a in soup_all.find_all("a", class_="buttons__review"):
            ctas.append({"texte": clean(a.get_text()), "type": "lien revue interne", "emplacement": "bonus-box (offre)"})
        seen_c, ctas_u = set(), []
        for c in ctas:
            k = c["texte"] + "|" + c["type"]
            if k in seen_c and c["type"].startswith("lien affilié"):
                continue
            if k in seen_c:
                continue
            seen_c.add(k)
            ctas_u.append(c)
        n_visit = len([a for a in soup_all.find_all("a", class_="js-visit-button")])
        code_wrap = soup_all.select(".code_wrap")
        codes = [cw.get("data-code") for cw in code_wrap if cw.get("data-code")]
        main_code = "MELWLD" if "MELWLD" in codes else (codes[0] if codes else None)
        occ = body_txt.count(main_code) if main_code else 0
        pos_pct = round(body_txt.find(main_code) * 100 / len(body_txt)) if main_code and body_txt.find(main_code) >= 0 else None
        copie = bool(soup_all.select(".js-copy-to-clip"))
        tables = soup_all.find_all("table")
        t1 = clean(tables[0].get_text(" ", strip=True))[:200] if tables else None
        srcs = list(dict.fromkeys([sc.get("src") for sc in soup_all.find_all("script", src=True)]))
        techs = srcs if srcs else None
        meta = {
            "url_demandee": META_CURL[slug]["url_demandee"],
            "url_finale": META_CURL[slug]["url_finale"],
            "code_http": META_CURL[slug]["code_http"],
            "nombre_redirections": META_CURL[slug]["nombre_redirections"],
            "methode": methode,
            "date_collecte": date_collecte,
            "title": title,
            "meta_description": first_meta(soup_all, 'meta[name="description"]'),
            "canonical": canonical,
            "meta_robots": robots,
            "lang_html": (soup_all.html.get("lang") if soup_all.html else None),
            "h1": h1, "h2": h2, "h3": h3,
            "nombre_mots_approx": n_mots,
            "date_publication": None,
            "date_modification": None,
            "auteur": None,
            "date_verification_affichee": None,
            "og_title": og_t, "og_description": og_d, "og_image": og_i,
            "twitter_card": tw,
            "hreflang": hreflang,
            "json_ld_types": jld_types,
            "json_ld": jlds,
            "breadcrumbs": {"presente": False, "detail": None},
            "images": {"total": len(imgs), "avec_alt": len([i for i in imgs if (i.get("alt") or "").strip()]), "exemples": img_ex},
            "liens_internes": {"total": len(internes), "exemples": uniq(internes, 15)},
            "liens_externes": {"total": len(externes), "exemples": uniq(externes, 15)},
            "ctas": {"total_approx": n_visit + len(soup_all.find_all("a", class_="buttons__review")),
                     "detail": ctas_u[:10]},
            "code_promo": {"affiche": bool(codes and occ > 0), "occurrences": occ or None,
                           "position_premiere_pct": pos_pct, "bouton_copie": copie},
            "tableaux": {"nombre": len(tables), "premier_tableau_resume": t1},
            "faq": {"presente": bool(q_list), "questions": q_list[:8]},
            "sommaire": {"presente": False},
            "scripts_technologies": techs,
            "signaux_affiliation": [
                "14 boutons js-visit-button vers /link/melbet-casino?visit_bonus=<id> (redirection affiliée vers Melbet Casino)",
                "Codes bonus copiables en 1 clic (.js-copy-to-clip / .code_wrap data-code=MELWLD, 5MELEXC25, 3MELEXC25, 2MELEXC25, 1MELEXC25, 50MELCHIPY)",
                "Compteurs communautaires affichés : 'This bonus was published on <date>', 'This casino was visited X times from this bonus', 'This bonus worked for X players'",
                "Bandeaux 'Restricted' sur les boutons de visite (géoblocage affiché au collecte) et lien 'Full Review' vers la revue affiliée",
            ],
            "page_bloquee": {"bloquee": False, "raison": None},
            "non_recuperables": ["meta_robots", "twitter_card", "json_ld (aucun bloc ld+json)", "date_publication (page ; dates 'published on' uniquement par offre)",
                                 "date_modification", "auteur", "date_verification_affichee", "breadcrumbs (absente)", "sommaire (absent)", "tableaux (aucun)"],
        }
        liens_out = ["LIENS INTERNES (même site) — %d occurrences, %d uniques" % (len(internes), len(ui))]
        for x in ui:
            liens_out.append("%s -> %s" % (x["ancre"] or "(sans ancre)", x["href"]))
        liens_out.append("")
        liens_out.append("LIENS EXTERNES — %d occurrences, %d uniques" % (len(externes), len(ue)))
        for x in ue:
            liens_out.append("%s -> %s" % (x["ancre"] or "(sans ancre)", x["href"]))
    else:
        meta = {
            "url_demandee": META_CURL[slug]["url_demandee"],
            "url_finale": META_CURL[slug]["url_finale"],
            "code_http": META_CURL[slug]["code_http"],
            "nombre_redirections": META_CURL[slug]["nombre_redirections"],
            "methode": methode,
            "date_collecte": date_collecte,
            "title": title,
            "meta_description": None, "canonical": None, "meta_robots": first_meta(soup_all, 'meta[name="robots"]'),
            "lang_html": (soup_all.html.get("lang") if soup_all.html else None),
            "h1": [], "h2": [], "h3": [],
            "nombre_mots_approx": n_mots or None,
            "date_publication": None, "date_modification": None, "auteur": None,
            "date_verification_affichee": None,
            "og_title": None, "og_description": None, "og_image": None, "twitter_card": None,
            "hreflang": [], "json_ld_types": [], "json_ld": [],
            "breadcrumbs": {"presente": None, "detail": None},
            "images": {"total": len(imgs) or None, "avec_alt": len([i for i in imgs if (i.get("alt") or "").strip()]) or None, "exemples": img_ex},
            "liens_internes": {"total": None, "exemples": []},
            "liens_externes": {"total": None, "exemples": []},
            "ctas": {"total_approx": None, "detail": []},
            "code_promo": {"affiche": None, "occurrences": None, "position_premiere_pct": None, "bouton_copie": None},
            "tableaux": {"nombre": None, "premier_tableau_resume": None},
            "faq": {"presente": None, "questions": []},
            "sommaire": {"presente": None},
            "scripts_technologies": None,
            "signaux_affiliation": None,
            "page_bloquee": {"bloquee": True, "raison": RAISONS[slug]},
            "non_recuperables": ["title (page de challenge/blocage uniquement)", "meta_description", "canonical", "h1/h2/h3", "contenu textuel réel",
                                 "dates (publication/modification/vérification)", "auteur", "og_*", "twitter_card", "hreflang", "json_ld",
                                 "breadcrumbs", "images de contenu", "liens internes/externes réels", "ctas", "code_promo", "tableaux", "faq", "sommaire",
                                 "scripts_technologies", "signaux_affiliation"],
        }
        liens_out = ["LIENS INTERNES (même site)\n(aucun — page de challenge/blocage anti-bot, contenu réel non récupéré)", "",
                     "LIENS EXTERNES\n(aucun — page de challenge/blocage anti-bot, contenu réel non récupéré)"]
        # si le HTML de blocage contient malgré tout des liens, les lister à part
        if ui or ue:
            liens_out.append("")
            if ui:
                liens_out.append("Liens techniques présents dans la page de blocage (interne) :")
                for x in ui[:15]:
                    liens_out.append("%s -> %s" % (x["ancre"] or "(sans ancre)", x["href"]))
            if ue:
                liens_out.append("Liens techniques présents dans la page de blocage (externe) :")
                for x in ue[:15]:
                    liens_out.append("%s -> %s" % (x["ancre"] or "(sans ancre)", x["href"]))

    txt_out = []
    if bloquee:
        txt_out.append("[PAGE NON RÉCUPÉRÉE — contenu réel inaccessible]")
        txt_out.append("Raison : %s" % RAISONS[slug])
        txt_out.append("Texte visible de la page de challenge/blocage (extrait brut) :")
        txt_out.append(body_txt[:1500] if body_txt else "(aucun texte visible)")
    else:
        txt_out.append(body_txt)
    open(os.path.join(DIR, slug + ".texte.txt"), "w", encoding="utf-8").write("\n".join(txt_out))
    open(os.path.join(DIR, slug + ".liens.txt"), "w", encoding="utf-8").write("\n".join(liens_out))
    open(os.path.join(DIR, slug + ".metadata.json"), "w", encoding="utf-8").write(
        json.dumps(meta, ensure_ascii=False, indent=2))

    print("== %s ==" % slug)
    print("  title:", title)
    print("  mots:", n_mots, "| internes:", len(internes), "(", len(ui), "uniq ) externes:", len(externes), "(", len(ue), ")")
    if slug == "chipy-melbet-bonus-codes":
        print("  codes:", codes, "| occ MELWLD:", occ, "| pos%:", pos_pct)
        print("  FAQ q:", len(q_list))
        for q in q_list:
            print("   -", q)
        print("  ctas approx:", meta["ctas"]["total_approx"], "| hreflang:", len(hreflang))
        print("  h2:", len(h2), "h3:", len(h3))
    else:
        print("  BLOQUEE:", RAISONS[slug][:80], "...")
        print("  texte blocage:", (body_txt or "(vide)")[:120])
print("DONE")
