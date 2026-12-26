"""Fabrique /en/index.html et /darija/index.html à partir de index.html et de langue/*.json.

À relancer après CHAQUE modification de index.html ou de langue/ :
    python3 outils/generer_langues.py
Ne jamais modifier en/index.html ni darija/index.html à la main.
"""
import html
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SITE = "https://digiclientstock.com"
LANGUES = {
    "en": {
        "dossier": "en", "attributs": 'lang="en"', "og": "en_US",
        "titre": "DigiGestion: customer and stock management software in Morocco",
        "description": "Management software for businesses in Morocco: customers, delivery notes, cheques, invoices and stock per warehouse. Works offline. 1 month free trial.",
        "og_titre": "DigiGestion — your customers, cheques and stock in one place",
        "og_description": "Windows software for Moroccan wholesalers and traders: delivery notes, cheques, due dates, stock per warehouse, cheque scanning by phone. 1 month free trial.",
    },
    "ary": {
        "dossier": "darija", "attributs": 'lang="ary" dir="rtl"', "og": "ar_MA",
        "titre": "DigiGestion: برنامج تسيير الكليان و السطوك فالمغرب",
        "description": "برنامج التسيير للشركات فالمغرب: الكليان، بونات التسليم، الشيكات، الفاكتورات و السطوك ديال كل مستودع. خدام بلا أنترنيت. جرب شهر فابور.",
        "og_titre": "DigiGestion — الكليان، الشيكات و السطوك ديالك فبلاصة وحدة",
        "og_description": "برنامج Windows لمالين الجملة و التجار المغاربة: بونات التسليم، الشيكات، الاستحقاقات، السطوك و سكان الشيكات بالتيليفون. جرب شهر فابور.",
    },
}
VIDES = {"img", "br", "input", "meta", "link", "hr", "source", "path", "circle", "rect", "use"}
GARDES = re.compile(r"^(Colonne|À écrire|Aussi accepté|obligatoire|vide|avec accent)$")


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
                brut = avant + html.escape(trad, quote=False) + apres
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
                                   lambda m: m.group(1) + html.escape(trad) + '"', texte, count=1)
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
            self.sortie[-1] = self.sortie[-1][:-2] + ' value="%s">' % html.escape(fr)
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

    def handle_decl(self, d):
        self._vider()
        self.sortie.append("<!%s>" % d)


def un(page, motif, remplacement):
    page, n = re.subn(motif, lambda m: remplacement, page, count=1, flags=re.S)
    if n != 1:
        sys.exit("Introuvable dans index.html : " + motif)
    return page


def generer(langue, source):
    r = LANGUES[langue]
    dico = json.loads((RACINE / "langue" / (langue + ".json")).read_text(encoding="utf-8"))
    t = Traducteur(dico)
    t.feed(source)
    t.close()
    t._vider()
    page, adresse = "".join(t.sortie), "%s/%s/" % (SITE, r["dossier"])
    e = html.escape
    page = un(page, r'<html lang="fr">', "<html %s>" % r["attributs"])
    page = un(page, r"<script>\n/\* Langue du site.*?</script>",
              "<script>\nwindow.DIGI_LANG=%s;window.DIGI_TITRE=%s;\n"
              'window.DIGI_DICT=fetch("/langue/%s.json").then(function(r){if(!r.ok)throw 0;return r.json();});\n</script>'
              % (json.dumps(langue), json.dumps(r["titre"], ensure_ascii=False), langue))
    page = un(page, r"<title>.*?</title>", "<title>%s</title>" % e(r["titre"]))
    page = un(page, r'<link rel="canonical"[^>]*>', '<link rel="canonical" href="%s">' % adresse)
    for cle, val in (("description", r["description"]),):
        page = un(page, r'<meta name="%s"[^>]*>' % cle, '<meta name="%s" content="%s">' % (cle, e(val)))
    for cle, val in (("locale", r["og"]), ("url", adresse), ("title", r["og_titre"]), ("description", r["og_description"])):
        page = un(page, r'<meta property="og:%s"[^>]*>' % cle, '<meta property="og:%s" content="%s">' % (cle, e(val)))
    page = un(page, r'"description":"Gestion des clients[^"]*"', '"description":%s' % json.dumps(r["og_description"], ensure_ascii=False))
    for fr, tr in (("Essai gratuit 1 mois", {"en": "1 month free trial", "ary": "شهر فابور"}), ("Licence mensuelle", {"en": "Monthly licence", "ary": "رخصة ديال شهر"}),
                   ("Licence 3 mois", {"en": "3-month licence", "ary": "رخصة ديال 3 شهور"}), ("Licence annuelle", {"en": "Yearly licence", "ary": "رخصة ديال عام"}),
                   ("Licence permanente", {"en": "Permanent licence", "ary": "رخصة دائمة"})):
        page = page.replace('"description":"%s"' % fr, '"description":"%s"' % tr[langue])
    if langue == "ary":
        page = un(page, r"&family=JetBrains", "&family=Cairo:wght@400;600;700;800&family=JetBrains")
    page = page.replace("<!doctype html>", "<!doctype html><!-- Page fabriquée par outils/generer_langues.py : ne pas modifier ici. -->", 1)
    sortie = RACINE / r["dossier"] / "index.html"
    sortie.write_text(page, encoding="utf-8")
    print("%s : %d textes sans traduction" % (sortie.relative_to(RACINE), len(t.absents)))
    if "-v" in sys.argv:
        for x in sorted(t.absents):
            print("   ", x)


if __name__ == "__main__":
    src = (RACINE / "index.html").read_text(encoding="utf-8")
    for l in LANGUES:
        generer(l, src)
