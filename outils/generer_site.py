"""Fabrique toutes les pages du site à partir de _source/site.html et de langue/*.json.

    python3 outils/generer_site.py        (-v liste les textes sans traduction)

À relancer après CHAQUE modification de _source/ ou de langue/, puis committer le résultat.
Une adresse par partie du site, en trois langues : /tarifs/, /en/tarifs/, /darija/tarifs/…
Sont aussi fabriqués : site.css, js/*.js, 404.html, sitemap.xml et llms.txt.
Ne jamais modifier ces fichiers à la main : le script s'arrête s'il en trouve un modifié
(reporter la modification dans _source/site.html, puis relancer avec --force).
"""
import hashlib
import html
import json
import re
import sys
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SITE = "https://digiclientstock.com"
MARQUE = re.compile(r"(?:<!--|/\*) Fabriqué par outils/generer_site\.py, ne pas modifier\. (\w+) (?:-->|\*/)\n?")
VERBEUX, FORCE = "-v" in sys.argv, "--force" in sys.argv

LANGUES = {
    "fr": {"base": "/", "attributs": 'lang="fr"', "og": "fr_MA", "hreflang": "fr"},
    "en": {"base": "/en/", "attributs": 'lang="en"', "og": "en_US", "hreflang": "en"},
    "ary": {"base": "/darija/", "attributs": 'lang="ary" dir="rtl"', "og": "ar_MA", "hreflang": "ar-MA"},
}
PAGES = json.loads((RACINE / "_source" / "pages.json").read_text(encoding="utf-8"))
OFFRES = {
    "Essai gratuit 1 mois": ("1 month free trial", "شهر فابور"), "Licence mensuelle": ("Monthly licence", "رخصة ديال شهر"),
    "Licence 3 mois": ("3-month licence", "رخصة ديال 3 شهور"), "Licence annuelle": ("Yearly licence", "رخصة ديال عام"),
    "Licence permanente": ("Permanent licence", "رخصة دائمة"),
}
VIDES = {"img", "br", "input", "meta", "link", "hr", "source", "path", "circle", "rect", "use"}
GARDES = re.compile(r"^(Colonne|À écrire|Aussi accepté|obligatoire|vide|avec accent)$")
e = html.escape


# ------------------------------------------------------------------ traduction
class Traducteur(HTMLParser):
    """Recopie la page telle quelle et ne remplace que les textes connus du dictionnaire."""

    def __init__(self, dico):
        super().__init__(convert_charrefs=False)
        self.dico, self.sortie, self.pile, self.tampon = dico, [], [], []
        self.absents = set()

    def _saute(self):
        return any(p["saute"] for p in self.pile)

    def _vider(self):
        brut, self.tampon = "".join(self.tampon), []
        if not brut:
            return
        cle = " ".join(html.unescape(brut).split())
        if cle and not self._saute():
            trad = self.dico.get(cle)
            guide = any(p["guide"] for p in self.pile) and any(p["tag"] == "table" for p in self.pile)
            if trad is None:
                if re.search(r"[A-Za-zÀ-ÿ]{3}", cle):
                    self.absents.add(cle)
            elif not (guide and len(cle) < 18 and not GARDES.match(cle)):
                avant = re.match(r"\s*", brut).group()
                apres = re.search(r"\s*$", brut).group()
                brut = avant + e(trad, quote=False) + apres
        self.sortie.append(brut)

    def _balise(self, tag, attrs):
        self._vider()
        a, texte = dict(attrs), self.get_starttag_text()
        saute = (tag in ("script", "style", "code") or "data-langue" in a or "data-lang-lien" in a
                 or "lang-btn" in (a.get("class") or "").split() or a.get("id") == "aiLog")
        if not (saute or self._saute()):
            for nom in ("placeholder", "aria-label", "title", "alt"):
                trad = self.dico.get(" ".join((a.get(nom) or "").split()))
                if trad:
                    texte = re.sub(r'(\s%s=")[^"]*"' % nom,
                                   lambda m: m.group(1) + e(trad) + '"', texte, count=1)
                elif nom == "alt" and a.get("alt"):
                    self.absents.add("[alt] " + a["alt"])
        self.sortie.append(texte)
        return {"tag": tag, "saute": saute, "guide": a.get("data-page") == "guide"}, "value" in a

    def handle_starttag(self, tag, attrs):
        etat, valeur = self._balise(tag, attrs)
        if tag == "option" and not valeur:
            # Le site lit la valeur française d'une liste : elle ne doit pas être traduite.
            self.sortie[-1] = self.sortie[-1][:-1] + "\0>"
        if tag not in VIDES:
            self.pile.append(etat)

    def handle_startendtag(self, tag, attrs):
        self._balise(tag, attrs)

    def handle_endtag(self, tag):
        if tag == "option" and self.sortie[-1].endswith("\0>"):
            fr = " ".join(html.unescape("".join(self.tampon)).split())
            self.sortie[-1] = self.sortie[-1][:-2] + ' value="%s">' % e(fr)
        self._vider()
        if tag not in VIDES:
            while self.pile and self.pile.pop()["tag"] != tag:
                pass
        self.sortie.append("</%s>" % tag)

    def handle_data(self, d): self.tampon.append(d)
    def handle_entityref(self, n): self.tampon.append("&%s;" % n)
    def handle_charref(self, n): self.tampon.append("&#%s;" % n)

    def handle_comment(self, d):
        self._vider()
        self.sortie.append("<!--%s-->" % d)


def traduire(corps, dico, absents):
    t = Traducteur(dico)
    t.feed(corps)
    t.close()
    t._vider()
    absents |= t.absents
    return "".join(t.sortie)


def insecables(corps):
    """Typographie française : « », ?, !, : et ; ne se retrouvent jamais seuls au début d'une ligne."""
    morceaux = re.split(r"(<(?:script|style|option|textarea|code)\b.*?</(?:script|style|option|textarea|code)>|<!--.*?-->|<[^>]+>)", corps, flags=re.S)
    for i in range(0, len(morceaux), 2):
        morceaux[i] = re.sub(r"« ", "«\u00a0", re.sub(r" (?=[»?!:;])", "\u00a0", morceaux[i]))
    return "".join(morceaux)


# ------------------------------------------------------------------ lecture de la source
def entre(texte, debut, fin):
    i = texte.index(debut) + len(debut)
    return texte[i:texte.index(fin, i)]


def lire_astuces(js):
    """Les fiches de l'assistant (window.DIGI_KB, écrites en JavaScript) → liste Python."""
    bloc = js[js.index("[", js.index("window.DIGI_KB = ")):js.rindex("]") + 1]
    chaine = r'("(?:\\.|[^"\\])*")'
    bloc = re.sub(chaine + r"|/\*.*?\*/|//[^\n]*", lambda m: m[1] or "", bloc, flags=re.S)
    bloc = re.sub(chaine + r"|([{,]\s*)([a-z]\w*)\s*:", lambda m: m[1] or '%s"%s":' % (m[2], m[3]), bloc)
    bloc = re.sub(chaine + r"|,(\s*[\]}])", lambda m: m[1] or m[2], bloc)
    return json.loads(bloc)


def reponses(astuces, langue, dico):
    """Toutes les fiches en clair dans la page : lisibles sans JavaScript, par Google et par les assistants IA."""
    ordre = ["Paiements & chèques", "Commandes & livraisons", "Clients & soldes", "Stock & articles", "Fournisseurs", "Comptabilité"]
    groupes = {}
    for x in sorted(astuces, key=lambda x: ordre.index(x["cat"]) if x["cat"] in ordre else len(ordre)):
        if langue == "fr":
            titre, corps = x["t"], "<p>%s</p>" % e(x["a"], quote=False)
            etapes = x.get("s") or []
            fin = "<p><b>Bon à savoir :</b> %s</p>" % e(x["n"], quote=False) if x.get("n") else ""
            cat = x["cat"]
        else:
            # Les fiches longues n'existent qu'en français : ici, la question et les étapes courtes traduites.
            textes = [x.get("q"), x["cat"], *(x.get("b") or [])]
            if not x.get("q") or not all(t in dico for t in textes):
                continue
            titre, cat, *etapes = [dico[t] for t in textes]
            corps = fin = ""
        if etapes:
            corps += "<ol>%s</ol>" % "".join("<li>%s</li>" % e(s, quote=False) for s in etapes)
        groupes.setdefault(cat, []).append(
            '<details id="%s"><summary>%s</summary><div class="a">%s</div></details>' % (x["id"], e(titre, quote=False), corps + fin))
    return "\n".join('<details class="qr"%s><summary><h3>%s</h3><span>%d</span></summary>\n<div class="faq">\n%s\n</div></details>'
                     % ("" if i else " open", e(c, quote=False), len(l), "\n".join(l)) for i, (c, l) in enumerate(groupes.items()))


# ------------------------------------------------------------------ écriture
def empreinte(texte):
    return hashlib.sha256(texte.encode("utf-8")).hexdigest()[:12]


def ecrire(chemin, texte):
    """Écrit un fichier fabriqué, sauf si quelqu'un l'a modifié à la main. Renvoie True s'il a changé."""
    f = RACINE / chemin
    signe = {".css": "/* %s */", ".js": "/* %s */"}.get(f.suffix, "<!-- %s -->") % (
        "Fabriqué par outils/generer_site.py, ne pas modifier. " + empreinte(texte)) + "\n"
    nouveau = texte.replace("<!doctype html>", "<!doctype html>" + signe, 1) if f.suffix == ".html" else signe + texte
    if f.exists():
        ancien = f.read_text(encoding="utf-8")
        if ancien == nouveau:
            return False
        m = MARQUE.search(ancien)
        if not FORCE and (not m or empreinte(ancien.replace(m[0], "", 1)) != m[1]):
            sys.exit("ARRÊT : %s a été modifié à la main.\nReporter cette modification dans _source/site.html, "
                     "puis relancer avec --force (qui remplace le fichier)." % chemin)
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(nouveau, encoding="utf-8")
    return True


def adresse(langue, page):
    return LANGUES[langue]["base"] + ("" if page == "accueil" else page + "/")


def tete(langue, page, fichiers):
    """Avant tout affichage : bonne langue, bon thème, et anciennes adresses en # envoyées aux nouvelles."""
    l, code = LANGUES[langue], []
    if langue == "fr":
        code.append('var q,l;try{q=(location.search.match(/[?&]lang=(fr|en|ary)\\b/)||[])[1];if(q)localStorage.setItem("digi-langue",q);'
                    'l=localStorage.getItem("digi-langue");}catch(e){}l=q||l;')
        code.append('var p={en:"/en/",ary:"/darija/"}[l]||"/";')
    else:
        code.append('var p="%s";' % l["base"])
    if page == "accueil":
        code.append('var h=location.hash.slice(1);if(/^(%s)$/.test(h)){location.replace(p+h+"/");return;}'
                    % "|".join(x for x in PAGES if x != "accueil"))
    if langue == "fr":
        reste = "" if page == "accueil" else page + "/"
        code.append('if(p!=="/"){location.replace(p+"%s"+location.hash);return;}if(q)history.replaceState(null,"",location.pathname+location.hash);' % reste)
    code.append('try{var t=localStorage.getItem("digi-theme");if(t)document.documentElement.setAttribute("data-theme",t);}catch(e){}')
    dico = "" if langue == "fr" else 'window.DIGI_DICT=fetch("/langue/%s.json?v=%s").then(function(r){if(!r.ok)throw 0;return r.json();});' % (
        langue, fichiers["dico"][langue])
    return ('<script>\nwindow.DIGI_LANG="%s";window.DIGI_BASE="%s";window.DIGI_AIDE="%s";%s\n(function(){%s})();\n</script>'
            % (langue, l["base"], fichiers["aide"], dico, "".join(code)))


def donnees(langue, page, ld, texte):
    """JSON-LD : le logiciel et l'éditeur sur l'accueil et les tarifs, les questions des tarifs, un fil d'Ariane ailleurs."""
    p, graphe = PAGES[page][langue], []
    rang = {"en": 0, "ary": 1}.get(langue)
    if page in ("accueil", "tarifs"):
        logiciel, editeur = json.loads(json.dumps(ld["@graph"]))
        logiciel["description"] = PAGES["accueil"][langue]["description"]
        logiciel["publisher"] = {"@id": SITE + "/#editeur"}
        for o in logiciel.get("offers", []):
            o["url"] = SITE + adresse(langue, "tarifs")
            if rang is not None and o.get("description") in OFFRES:
                o["description"] = OFFRES[o["description"]][rang]
        editeur.update({"@id": SITE + "/#editeur", "logo": SITE + "/img/logo.png"})
        graphe += [logiciel, editeur]
    if page == "accueil":
        graphe.append({"@type": "WebSite", "name": "DigiGestion", "url": SITE + adresse(langue, page),
                       "inLanguage": LANGUES[langue]["hreflang"], "publisher": {"@id": SITE + "/#editeur"}})
    else:
        graphe.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "DigiGestion", "item": SITE + adresse(langue, "accueil")},
            {"@type": "ListItem", "position": 2, "name": p["nom"], "item": SITE + adresse(langue, page)}]})
    if page == "tarifs":
        clair = lambda h: " ".join(html.unescape(re.sub(r"<[^>]+>", " ", h)).split())
        graphe.append({"@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": clair(q), "acceptedAnswer": {"@type": "Answer", "text": clair(r)}}
            for q, r in re.findall(r"<details[^>]*><summary>(.*?)</summary>(.*?)</details>", texte, re.S)]})
    return json.dumps({"@context": "https://schema.org", "@graph": graphe}, ensure_ascii=False)


def main():
    source = (RACINE / "_source" / "site.html").read_text(encoding="utf-8")
    dicos = {l: json.loads((RACINE / "langue" / (l + ".json")).read_text(encoding="utf-8")) for l in LANGUES if l != "fr"}
    dicos["fr"] = {}

    entete, corps = source[source.index("<!doctype"):].split("</head><body>", 1)
    avant, reste = corps.split("<main>", 1)
    sections, apres = reste.split("</main>", 1)
    sections = {re.search(r'data-page="(\w+)"', s)[1]: s for s in re.split(r'(?=<section class="page")', sections)[1:]}
    absentes = set(PAGES) ^ set(sections)
    if absentes:
        sys.exit("Page présente dans un seul des deux fichiers de _source/ : " + ", ".join(sorted(absentes)))
    pied, *scripts = apres.split("<script>\n")
    scripts = [s[:s.rindex("</script>")] for s in scripts]
    kb, lecteur, kb_guide, assistant, principal, traduction = scripts
    ld = json.loads(entre(entete, '<script type="application/ld+json">', "</script>"))
    icone = re.search(r'<link rel="icon"[^>]*>', entete)[0]
    astuces = lire_astuces(kb)

    # Fichiers communs : gardés en mémoire par le navigateur, l'adresse change quand le contenu change.
    fichiers = {"dico": {l: hashlib.sha256((RACINE / "langue" / (l + ".json")).read_bytes()).hexdigest()[:8] for l in dicos if l != "fr"}}
    for nom, chemin, contenu in (
            ("css", "site.css", "\n".join(re.findall(r"<style>(.*?)</style>", re.sub(r"<noscript>.*?</noscript>", "", entete), re.S))),
            ("aide", "js/aide.js", kb + kb_guide + assistant), ("guide", "js/guide.js", lecteur),
            ("site", "js/site.js", principal + traduction)):
        ecrire(chemin, contenu)
        fichiers[nom] = "/%s?v=%s" % (chemin, empreinte(contenu)[:8])

    plan = RACINE / "sitemap.xml"
    dates = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", plan.read_text(encoding="utf-8"))) if plan.exists() else {}
    absents = {l: set() for l in LANGUES}
    entrees = []
    for page, infos in PAGES.items():
        cache = infos.get("cache")
        for langue, l in LANGUES.items():
            if langue not in infos:
                continue
            p, url = infos[langue], SITE + adresse(langue, page)
            contenu = sections[page].replace('<section class="page"', '<section class="page active"', 1)
            haut = avant
            for x in PAGES:
                # Onglet du menu qui correspond à cette page
                if x == page:
                    haut = re.sub(r'<a href="#%s"' % x, r'\g<0> aria-current="page"', haut, count=1)
            haut = re.sub(r'<a (href="#\w+") data-also="([^"]*)"',
                          lambda m: '<a %s%s' % (m[1], ' aria-current="page"' if page in m[2].split() else ""), haut)
            texte = haut + "<main>\n\n" + contenu + "</main>" + pied
            if langue != "fr":
                texte = traduire(texte, dicos[langue], absents[langue])
            texte = texte.replace("<!--TOUTES_LES_REPONSES-->", reponses(astuces, langue, dicos[langue]))
            if langue == "fr":
                texte = insecables(texte)
            # Liens entre les pages
            texte = re.sub(r'href="#\w+" data-astuce="([\w-]+)"', lambda m: 'href="%s#%s" data-astuce="%s"' % (adresse(langue, "astuces"), m[1], m[1]), texte)
            texte = re.sub(r'href="#(%s)"' % "|".join(PAGES), lambda m: 'href="%s"' % adresse(langue, m[1]), texte)
            for autre in LANGUES:
                texte = texte.replace('href="%s" hreflang="%s"' % (LANGUES[autre]["base"], LANGUES[autre]["hreflang"]),
                                      'href="%s" hreflang="%s"' % (adresse(autre, page if autre in infos else "accueil"), LANGUES[autre]["hreflang"]))
            t = ['<!doctype html><html %s><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">' % l["attributs"],
                 "<title>%s</title>" % e(p["titre"], quote=False)]
            if cache:
                t.append('<meta name="robots" content="noindex">')
            t += [tete(langue, page, fichiers) if not cache else '<script>window.DIGI_LANG="fr";window.DIGI_BASE="/";window.DIGI_AIDE="%s";</script>' % fichiers["aide"], icone,
                  '<link rel="apple-touch-icon" href="/img/icone-180.png">',
                  '<link rel="preload" href="/polices/%s-latin.woff2" as="font" type="font/woff2" crossorigin>' % ("figtree" if langue != "ary" else "cairo"),
                  '<link rel="preload" href="/polices/%s.woff2" as="font" type="font/woff2" crossorigin>' % ("bricolage-latin" if langue != "ary" else "cairo-arabic"),
                  '<link rel="stylesheet" href="%s">' % fichiers["css"], '<meta name="theme-color" content="#06232c">']
            if not cache:
                t.append('<meta name="description" content="%s">' % e(p["description"]))
                t.append('<link rel="canonical" href="%s">' % url)
                liens = [(LANGUES[a]["hreflang"], SITE + adresse(a, page)) for a in LANGUES] + [("x-default", SITE + adresse("fr", page))]
                t += ['<link rel="alternate" hreflang="%s" href="%s">' % x for x in liens]
                for cle, val in (("type", "website"), ("locale", l["og"]), ("site_name", "DigiGestion"), ("url", url),
                                 ("title", p.get("partage", p["titre"])), ("description", p["description"]),
                                 ("image", SITE + "/img/og.jpg"), ("image:width", "1200"), ("image:height", "630")):
                    t.append('<meta property="og:%s" content="%s">' % (cle, e(val)))
                t += ['<meta name="twitter:card" content="summary_large_image">', '<meta name="twitter:image" content="%s/img/og.jpg">' % SITE,
                      '<script type="application/ld+json">\n%s\n</script>' % donnees(langue, page, ld, texte)]
            js = {"astuces": ["aide"], "guide": ["guide"]}.get(page, []) + ["site"]
            t.append("\n".join('<script defer src="%s"></script>' % fichiers[j] for j in js))
            t.append('<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":["/telechargement/*","/modeles/*","/video/*","/img/*"]}}]},"eagerness":"moderate"}]}</script>')
            fini = "\n".join(t) + "\n</head><body data-page=\"%s\">" % page + texte.rstrip() + "\n</body></html>\n"
            change = ecrire("404.html" if cache else adresse(langue, page).strip("/") + "/index.html" if adresse(langue, page) != "/" else "index.html", fini)
            if not cache:
                jour = date.today().isoformat() if change or url not in dates else dates[url]
                entrees.append("  <url><loc>%s</loc><lastmod>%s</lastmod>%s</url>" % (
                    url, jour, "".join('<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % x for x in liens)))
    plan.write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
                    'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n%s\n</urlset>\n' % "\n".join(entrees), encoding="utf-8")
    (RACINE / "llms.txt").write_text(
        "# DigiGestion\n\n> %s\n\n%s\n\n## Pages\n\n%s\n" % (
            PAGES["accueil"]["fr"]["description"], (RACINE / "_source" / "presentation.txt").read_text(encoding="utf-8").strip(),
            "\n".join("- [%s](%s): %s" % (x["fr"]["nom"], SITE + adresse("fr", n), x["fr"]["description"]) for n, x in PAGES.items() if not x.get("cache"))),
        encoding="utf-8")
    print("%d pages. Textes sans traduction : %s" % (len(entrees), ", ".join("%s %d" % (l, len(a)) for l, a in absents.items() if l != "fr")))
    if VERBEUX:
        for l, a in absents.items():
            for x in sorted(a):
                print("  ", l, x)


if __name__ == "__main__":
    main()
