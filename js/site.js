/* Fabriqué par outils/generer_site.py, ne pas modifier. 8a2b6c840f06 */
(function(){
"use strict";
document.documentElement.classList.add("js");
var root = document.documentElement;
var $ = function(s, c){ return (c||document).querySelector(s); };
var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
var DL = "https://digiclientstock.com/telechargement/Installer_Digi.exe";
var WA = "212678651359", MAIL = "digiclientstock@gmail.com";

function toast(msg){ var t=$("#toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(function(){t.classList.remove("show");},2600); }
function fmt(n){ var neg=n<0; n=Math.abs(n); var s=n.toFixed(2).split("."); return (neg?"−":"")+s[0].replace(/\B(?=(\d{3})+(?!\d))/g," ")+","+s[1]; }
function dh(n){ return fmt(n)+" DH"; }
function openLink(href){ var a=document.createElement("a"); a.href=href; a.target="_blank"; a.rel="noopener"; document.body.appendChild(a); a.click(); a.remove(); }
try{ $("#yr").textContent = new Date().getFullYear(); }catch(e){}

/* ------------------------------ Thème ------------------------------ */
function isDark(){ var t=root.getAttribute("data-theme"); if(t) return t==="dark"; return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches; }
function themeIcon(){ $("#themeBtn use").setAttribute("href", isDark() ? "#i-sun" : "#i-moon"); }
$("#themeBtn").addEventListener("click", function(){
  root.setAttribute("data-theme", isDark() ? "light" : "dark");
  try{ localStorage.setItem("digi-theme", root.getAttribute("data-theme")); }catch(e){}
  themeIcon(); setShotTheme(isDark() ? "dark" : "light");
});
try{ var saved=localStorage.getItem("digi-theme"); if(saved && !root.getAttribute("data-theme")) root.setAttribute("data-theme", saved); }catch(e){}
themeIcon();
if(window.matchMedia){ matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){ themeIcon(); }); }

/* ---------------- Captures : clair / sombre du logiciel ---------------- */
var shotTheme = isDark() ? "dark" : "light";
var NO_DARK = {doc_export_comptable:1};   // fichier Excel : pas de version sombre
var SHOT_LANG=({en:{dc_accueil:"en_dc_accueil",dc_fiche:"en_dc_fiche",doc_facture:"en_doc_facture",ds_inventaire:"en_ds_inventaire"},ary:{dc_accueil:"ar_dc_accueil",dc_fiche:"ar_dc_fiche",doc_facture:"ar_doc_facture"}})[window.DIGI_LANG]||{};
function shotSrc(name){ if(SHOT_LANG[name]) return "/img/"+SHOT_LANG[name]+".webp"; return "/img/"+name+(shotTheme==="dark" && !NO_DARK[name] ? "_dark" : "")+".webp"; }
function setShotTheme(t){
  shotTheme = t;
  $$("img[data-shot]").forEach(function(img){ img.src = shotSrc(img.getAttribute("data-shot")); });
  $$(".win").forEach(function(w){ w.classList.toggle("dark", t==="dark"); });
  $$("[data-shot-theme]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-shot-theme")===t ? "true":"false"); });
}
document.addEventListener("click", function(e){ var b=e.target.closest("[data-shot-theme]"); if(b) setShotTheme(b.getAttribute("data-shot-theme")); });

/* ------------------------------ Routeur ------------------------------ */
var ICI = document.body.getAttribute("data-page");
function route(){
  observeReveal();
  if(ICI==="multiposte") netStart();
  if(ICI==="guide") loadXLSX();
}
/* L'assistant et ses réponses pèsent lourd : chargés à la première ouverture (déjà présents sur la page Aide). */
function assistant(){
  if(window.digiOuvrirAssistant){ window.digiOuvrirAssistant(); return; }
  if(assistant._s) return;
  var sc=assistant._s=document.createElement("script"); sc.src=window.DIGI_AIDE;
  sc.onload=function(){ window.digiOuvrirAssistant(); };
  sc.onerror=function(){ assistant._s=null; location.href=window.DIGI_BASE+"contact/"; };
  document.body.appendChild(sc);
}
if(ICI!=="astuces") $("#aiFab").addEventListener("click", function(){ if(!window.digiOuvrirAssistant) assistant(); });
$("#burger").addEventListener("click", function(){ var o=$("#tabs").classList.toggle("open"); this.setAttribute("aria-expanded", o?"true":"false"); });

/* ----------------------- Apparition au défilement ----------------------- */
var io = ("IntersectionObserver" in window) && !reduce ? new IntersectionObserver(function(ents){
  ents.forEach(function(en){ if(en.isIntersecting){ en.target.classList.remove("pre"); io.unobserve(en.target); } });
},{rootMargin:"0px 0px -8% 0px"}) : null;
function observeReveal(){
  if(!io) return;
  $$(".page.active .rv").forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top > innerHeight*0.95){ el.classList.add("pre"); io.observe(el); }
  });
}

/* ------- Téléphone : captures à faire glisser, ouvertes après le menu du logiciel ------- */
if(matchMedia("(max-width:760px)").matches) $$(".feat .win, #tourWin, .langues-vues .win:first-child").forEach(function(w){
  if(!$("img",w)) return;
  w.classList.add("glisse"); w.tabIndex=0;
  if(/_/.test($("img",w).getAttribute("src")) && !/dlg_|doc_|\/ar_/.test($("img",w).src)) w.scrollLeft=130;
});
/* … et les longues listes montrent d'abord l'essentiel. */
if(matchMedia("(max-width:760px)").matches) $$(".feat .checks").forEach(function(l){
  var reste=$$("li",l).slice(3); if(reste.length<2) return;
  reste.forEach(function(x){ x.hidden=true; });
  var b=document.createElement("button"); b.type="button"; b.className="voir-plus"; b.textContent="Voir tous les détails";
  b.addEventListener("click", function(){ reste.forEach(function(x){ x.hidden=false; }); b.remove(); });
  l.after(b);
});


/* --------------------- Héros : vidéo de présentation --------------------- */
(function(){
  var box=$("#heroVid"), v=$("#heroVideo"), bar=$("#heroVidBar"); if(!box||!v) return;
  if(reduce){ v.removeAttribute("autoplay"); v.pause(); }
  box.querySelector("button").addEventListener("click", function(){
    if(box.classList.contains("son")){ v.muted=true; box.classList.remove("son"); return; }
    v.muted=false; v.currentTime=0; box.classList.add("son");
    var p=v.play(); if(p&&p.catch) p.catch(function(){ v.muted=true; box.classList.remove("son"); });
  });
  v.addEventListener("timeupdate", function(){ if(v.duration) bar.style.width=(100*v.currentTime/v.duration)+"%"; });
  if("IntersectionObserver" in window) new IntersectionObserver(function(e){
    if(!e[0].isIntersecting){ v.pause(); } else if(!reduce||box.classList.contains("son")){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  },{threshold:.2}).observe(box);
})();

/* --------------------- Héros : inclinaison 3D + zellige --------------------- */
(function(){
  var stage=$("#heroStage"), win=$("#heroWin");
  if(!reduce && stage){
    stage.addEventListener("mousemove", function(e){
      var r=stage.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      win.style.transform="rotateY("+(-9+x*14)+"deg) rotateX("+(4-y*10)+"deg)";
    });
    stage.addEventListener("mouseleave", function(){ win.style.transform=""; });
  }
  var cv=$("#zellige"); if(!cv) return;
  var ctx=cv.getContext("2d"), mx=-999, my=-999, raf=0, dpr=Math.min(2,window.devicePixelRatio||1);
  function star(x,y,r){ ctx.beginPath(); for(var i=0;i<16;i++){ var a=Math.PI/8*i, rr= i%2 ? r*0.62 : r; ctx.lineTo(x+Math.cos(a)*rr, y+Math.sin(a)*rr); } ctx.closePath(); }
  function draw(){
    raf=0; var w=cv.clientWidth, h=cv.clientHeight; if(!w) return;
    if(cv.width!==Math.round(w*dpr)){ cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); }
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    var s=72;
    for(var y=-s; y<h+s; y+=s){ for(var x=-s; x<w+s; x+=s){
      var ox = x + ((y/s)%2 ? s/2 : 0);
      var d=Math.hypot(ox-mx, y-my), glow=Math.max(0,1-d/260);
      ctx.strokeStyle="rgba(127,227,228,"+(0.07+glow*0.5)+")"; ctx.lineWidth=1;
      star(ox,y,22); ctx.stroke();
      if(glow>0.05){ ctx.fillStyle="rgba(243,192,107,"+(glow*0.12)+")"; ctx.fill(); }
    }}
  }
  function req(){ if(!raf) raf=requestAnimationFrame(draw); }
  var hero=cv.parentElement;
  hero.addEventListener("mousemove", function(e){ var r=cv.getBoundingClientRect(); mx=e.clientX-r.left; my=e.clientY-r.top; if(!reduce) req(); });
  hero.addEventListener("mouseleave", function(){ mx=my=-999; req(); });
  window.addEventListener("resize", req); req(); setTimeout(req,300);
})();

/* --------------- Cartes modules : halo qui suit le curseur --------------- */
$$(".module").forEach(function(m){ m.addEventListener("mousemove", function(e){ var r=m.getBoundingClientRect(); m.style.setProperty("--mx",(e.clientX-r.left)+"px"); m.style.setProperty("--my",(e.clientY-r.top)+"px"); }); });

/* ------------------------------ Visite guidée ------------------------------ */
var TOUR = [
  {mod:"DigiClient"},
  {id:"dc_accueil", ic:"i-home", t:"Accueil", p:"Le résumé de votre activité : CA du mois comparé au mois dernier, solde total dû, impayés, échéances des 7 prochains jours et meilleurs clients."},
  {id:"dc_clients", ic:"i-users", t:"Clients", p:"Recherche par nom, ville ou téléphone, filtres par ville et commercial, solde et instance de chaque client. Double-clic pour ouvrir la fiche."},
  {id:"dc_fiche", ic:"i-file", t:"Fiche client", p:"Tout l'historique du client, une couleur par type d'opération, le solde recalculé à chaque ligne et le report de l'année précédente. Les lignes d'un même BL sont regroupées."},
  {id:"dc_operation", ic:"i-bolt", t:"Opérations", p:"La saisie rapide du jour : toutes les opérations de tous les clients à une date, et le total payé."},
  {id:"dc_documents", ic:"i-list", t:"Devis et commandes", p:"Devis et bons de commande, avec leur statut, ce qui reste à livrer et les BL liés. Un clic sur « Transformer en bon de livraison » prépare le BL."},
  {id:"dc_echeancier", ic:"i-cal", t:"Échéancier", p:"Chaque chèque et effet en attente, tous clients confondus. Les retards en rouge, les échéances proches en orange."},
  {id:"dc_ca", ic:"i-chart", t:"Chiffre d'affaires", p:"Un chiffre en grand, celui des filtres choisis : client, ville, commercial, activité, période. Le détail par commercial et par activité en un clic."},
  {id:"dc_statistiques", ic:"i-chart", t:"Statistiques", p:"Délai réel de paiement (de la livraison à l'encaissement), montant encaissé, impayés et une note /100 par client. Meilleur client et meilleur commercial."},
  {id:"dc_informations", ic:"i-bulb", t:"Informations", p:"Nouveau : clients qui ne commandent plus, clients à risque, part de vos plus gros clients, stock qui dort, marge par article et CA comparé à l'an dernier."},
  {id:"dc_articles", ic:"i-box", t:"Articles", p:"Tous vos articles sur une ligne : catégorie, stock de chaque dépôt, prix de base, prix spéciaux, seuil, prix de revient, code-barres. Ruptures en rouge, sous le seuil en orange."},
  {id:"dc_tarifs", ic:"i-tag", t:"Tarifs", p:"Prix de base de chaque article et prix spécial par client, proposés automatiquement dans les bons de livraison et les devis."},
  {mod:"DigiStock"},
  {id:"ds_stock", ic:"i-box", t:"Stock", p:"Quantité de chaque article dans chaque dépôt, dans son unité, et pièces défectueuses à part. Scannez un code-barres dans la recherche pour trouver l'article."},
  {id:"ds_articles", ic:"i-list", t:"Articles", p:"La même page Articles que dans DigiClient : stock par dépôt, seuil, prix de revient, code-barres. On modifie ici, ça change partout."},
  {id:"ds_mouvements", ic:"i-swap", t:"Mouvements", p:"Entrées, sorties, casse et pertes, avec filtres article, dépôt et période. Les sorties des livraisons arrivent seules."},
  {id:"ds_transferts", ic:"i-truck", t:"Transferts", p:"Déplacer de la marchandise d'un dépôt à un autre en une seule saisie, avec un numéro T-…"},
  {id:"ds_historique", ic:"i-history", t:"Historique article", p:"Stock au début, entrées, sorties, stock à la fin, le détail ligne par ligne et le prix moyen d'achat."},
  {id:"ds_reappro", ic:"i-cart", t:"Réapprovisionnement", p:"Les articles sous leur seuil, dépôt par dépôt, avec la quantité manquante."},
  {id:"ds_inventaire", ic:"i-list", t:"Inventaire", p:"Quantité × prix de revient : la valeur de votre stock, par dépôt, à la date choisie, avec le total par unité."},
  {id:"ds_fournisseurs", ic:"i-users", t:"Fournisseurs", p:"Achats, règlements, solde dû, chèques pas encore débités, relevé et chiffre d'affaires par fournisseur."}
];
(function(){
  var list=$("#tourList"), img=$("#tourImg"), frame=$("#tourFrame"), cur=null; if(!list) return;
  TOUR.forEach(function(s){
    if(s.mod){ var d=document.createElement("div"); d.className="mod"; d.textContent=s.mod; list.appendChild(d); return; }
    var b=document.createElement("button"); b.type="button"; b.setAttribute("role","tab"); b.setAttribute("aria-selected","false"); b.dataset.id=s.id;
    b.innerHTML='<svg><use href="#'+s.ic+'"/></svg><span>'+s.t+'</span>';
    b.addEventListener("click", function(){ show(s, true); });
    list.appendChild(b);
  });
  function show(s, user){
    if(cur===s) return; cur=s;
    $$("button",list).forEach(function(b){ b.setAttribute("aria-selected", b.dataset.id===s.id ? "true":"false"); });
    frame.classList.add("swap");
    setTimeout(function(){
      img.setAttribute("data-shot", s.id); img.src=shotSrc(s.id); img.alt="Écran « "+s.t+" » de DigiGestion";
      img.setAttribute("height", 1075);
      $("#tourTitle").textContent = "DigiGestion — "+(s.id.indexOf("ds_")===0 ? "DigiStock" : "DigiClient")+" — "+s.t;
      $("#tourH").textContent=s.t; $("#tourP").textContent=s.p;
      frame.classList.remove("swap");
    }, cur && user ? 180 : 0);
  }
  show(TOUR[1]);
})();

/* ------------------------------ Galerie ------------------------------ */
var GAL = [
  ["bienvenue","dlg","Écran d'accueil","Votre entreprise, votre fond d'écran, et le choix du module."],
  ["dc_accueil","dc","Accueil","CA du mois, solde dû, impayés, échéances à 7 jours, top clients."],
  ["dc_clients","dc","Clients","Liste, recherche, filtres par ville et commercial, solde et instance."],
  ["dc_fiche","dc","Fiche client","Historique coloré, report de l'année, solde à chaque ligne."],
  ["dc_operation","dc","Opérations","Toutes les saisies d'une journée, tous clients confondus."],
  ["dc_documents","dc","Devis et commandes","Statuts, reste à livrer, BL liés."],
  ["dc_echeancier","dc","Échéancier","Chèques et effets en attente, retards et échéances proches."],
  ["dc_ca","dc","Chiffre d'affaires","Un chiffre clair selon les filtres choisis."],
  ["dc_statistiques","dc","Statistiques","Délai moyen de paiement, meilleur client, meilleur commercial."],
  ["dc_informations","dc","Informations · Clients","Nouveau : clients à relancer, clients à risque, concentration du CA."],
  ["dc_informations_stock","dc","Informations · Articles et stock","Articles qui marchent, stock qui dort, marge par article."],
  ["dc_informations_tendances","dc","Informations · Tendances","Le CA mois par mois, comparé à l'année précédente."],
  ["dlg_scan_cheque","dc","Chèque scanné par téléphone","Nouveau : l'image à gauche, les champs remplis à droite, le doute en orange."],
  ["dlg_en_attente","dc","En attente et sans suite","Nouveau : devis et commandes pas encore livrés, sans suite, BL annulés."],
  ["dlg_cloture","dlg","Clôture de période","Nouveau : les mois clôturés, chacun réouvrable."],
  ["dc_tarifs","dc","Tarifs","Prix de base et prix spéciaux par client."],
  ["dc_articles","dc","Articles","Catégorie, stock par dépôt, prix, seuil, code-barres : tout au même endroit."],
  ["dlg_fiche_article","dc","Fiche article","Tout se modifie ici et s'applique partout, stock de chaque dépôt compris."],
  ["dlg_bon_livraison","dc","Bon de livraison","Plusieurs articles, N° automatique, stock disponible affiché."],
  ["dlg_bl_depuis_bc","dc","BL préparé depuis des commandes","Deux bons de commande livrés dans un seul BL, une ligne en partiel."],
  ["dlg_livrer_commandes","dc","Livrer des bons de commande","Commandé, déjà livré, reste, à livrer : vous choisissez ce qui part."],
  ["dlg_livrer_partiel","dc","Reste à livrer","Un bon de commande partiellement livré : le reste attend."],
  ["dlg_devis","dc","Devis","Articles, prix spéciaux proposés, validité, statut."],
  ["dlg_bon_retour","dc","Bon de retour","La marchandise rendue revient dans le dépôt choisi."],
  ["dlg_reglements","dc","Nouveaux paiements","Plusieurs chèques d'un client enregistrés en une fois."],
  ["dlg_nouvel_article","dc","Nouvel article","Créé dans DigiClient, placé directement dans les dépôts DigiStock."],
  ["ds_articles","ds","Articles (DigiStock)","La même page, côté stock."],
  ["dlg_articles_sans_stock","ds","Articles absents du stock","Choisir d'un clic dans quels dépôts mettre les articles."],
  ["ds_stock","ds","Stock","Quantité par article et par dépôt, seuils de réapprovisionnement."],
  ["ds_mouvements","ds","Mouvements","Filtres article, dépôt, période et totaux."],
  ["ds_transferts","ds","Transferts","D'un dépôt à l'autre en une saisie."],
  ["ds_historique","ds","Historique article","Entrées, sorties, stock début et fin, prix moyen d'achat."],
  ["ds_reappro","ds","Réapprovisionnement","Articles sous leur seuil et quantités manquantes."],
  ["ds_inventaire","ds","Inventaire valorisé","Valeur du stock au prix de revient."],
  ["ds_comptage","ds","Comptage","Inventaire physique, écart et ajustement."],
  ["ds_fournisseurs","ds","Fournisseurs","Achats, réglé, dû, chèques à débiter."],
  ["ds_four_achats","ds","Achats","Un article ou une facture complète de plusieurs articles."],
  ["ds_four_reglements","ds","Règlements fournisseurs","Espèces, chèque, effet, virement ; « Marquer débité »."],
  ["ds_four_fiche","ds","Fiche fournisseur","Ce que vous devez en une ligne, puis le relevé de compte."],
  ["ds_four_fiche_articles","ds","Articles achetés à un fournisseur","Quantité, montant, prix moyen et dernier prix."],
  ["dlg_defectueux","ds","Pièces défectueuses","Mettre à part, réparer ou sortir, sans changer de dépôt."],
  ["ds_four_ca","ds","Achats par fournisseur","Par mois, total, part de chaque fournisseur."],
  ["dlg_achat_multiple","ds","Facture fournisseur","Plusieurs articles et le règlement du jour en une fois."],
  ["dlg_etiquettes","ds","Étiquettes code-barres","Choisissez les articles et le nombre d'étiquettes."],
  ["dlg_pertes","ds","Bilan des pertes","Casse et pertes valorisées, pour le comptable."],
  ["dlg_articles","ds","Articles","Unité, seuil, code-barres, archivage."],
  ["dlg_sauvegarde_drive","dlg","Sauvegarde sur Google Drive","Clé USB et Google Drive : copies automatiques et vérifiées."],
  ["dlg_langue","dlg","Langue","Langue du logiciel et langue des documents imprimés."],
  ["dlg_choix_langue","dlg","Premier lancement","La langue est demandée avant tout le reste."],
  ["ar_dc_accueil","dlg","Accueil en arabe","Les écrans se lisent de droite à gauche."],
  ["ar_dc_fiche","dlg","Fiche client en arabe","Les noms des clients et des articles ne changent pas."],
  ["en_dc_fiche","dlg","Fiche client en anglais","La même fiche, sur un autre poste."],
  ["dlg_visites","dlg","Visites guidées","Dans la démonstration : la visite montre où cliquer."],
  ["dlg_guide","dlg","Guide intégré (F1)","Chaque écran et chaque bouton expliqués, avec une recherche."],
  ["dlg_parametres","dlg","Paramètres","Entreprise, logo, Listes, Affichage, Réseau, Sauvegarde."],
  ["dlg_journal","dlg","Journal des modifications","Qui a fait quoi, et quand."],
  ["dlg_controle","dlg","Contrôle des données","Les incohérences repérées avant qu'elles coûtent cher."],
  ["dlg_nouveau_compte","dlg","Comptes employés","Rôle et accès module par module, page par page."],
  ["dlg_login","dlg","Connexion","Un compte par personne, mot de passe chiffré."],
  ["dlg_choix_poste","dlg","Première installation","Poste principal ou poste qui se connecte."],
  ["dlg_licence","dlg","Licence","Code machine à envoyer, licence à charger."],
  ["doc_bl","doc","Bon de livraison imprimé","Nouveau gabarit : bandeau, cadre client, totaux, signatures."],
  ["doc_facture","doc","Facture","HT, TVA, TTC et montant en toutes lettres."],
  ["ar_doc_facture","doc","Facture en arabe","Montant en lettres compris."],
  ["en_doc_facture","doc","Facture en anglais","Pour un client étranger, sans changer vos écrans."],
  ["doc_inventaire","doc","Inventaire imprimé","Valeur du stock, total par unité, défectueux à part."],
  ["doc_bc","doc","Bon de commande imprimé","Livraison prévue, montant en lettres, cases de signature."],
  ["doc_devis","doc","Devis imprimé","Validité, total HT / TVA / TTC, bon pour accord."],
  ["doc_etiquettes","doc","Étiquettes code-barres","Planche A4 de 24 étiquettes (3 × 8), nom et code."]
];
NO_DARK.ar_dc_accueil=NO_DARK.ar_dc_fiche=NO_DARK.en_dc_fiche=NO_DARK.ar_doc_facture=NO_DARK.en_doc_facture=NO_DARK.doc_inventaire=NO_DARK.doc_bl=NO_DARK.doc_facture=NO_DARK.doc_bc=NO_DARK.doc_devis=NO_DARK.doc_etiquettes=1;
(function(){
  var g=$("#gallery"); if(!g) return;
  GAL.forEach(function(it){
    var f=document.createElement("figure"); f.dataset.cat=it[1]; f.tabIndex=0;
    f.innerHTML='<div class="frame"><img '+(it[1]==="doc"?'':'data-shot="'+it[0]+'" ')+'src="'+shotSrc(it[0])+'" alt="'+it[2]+'" loading="lazy" width="1800" height="1100"></div><figcaption><b>'+it[2]+'</b><span>'+it[3]+'</span></figcaption>';
    g.appendChild(f);
  });
  $$(".fbtn").forEach(function(b){ b.addEventListener("click", function(){
    var c=b.getAttribute("data-filter");
    $$(".fbtn").forEach(function(x){ x.setAttribute("aria-pressed", x===b?"true":"false"); });
    $$("figure",g).forEach(function(f){ f.classList.toggle("hide", c!=="all" && f.dataset.cat!==c); });
  }); });
})();

/* ------------------- Trois langues (1.33.0) ------------------- */
$$("[data-langue]").forEach(function(b){ b.addEventListener("click", function(){
  var l=b.getAttribute("data-langue"), p=l==="fr" ? "" : l+"_", nom={fr:"français",en:"anglais",ar:"arabe"}[l], e=$("#langueEcran"), d=$("#langueFacture");
  $$("[data-langue]").forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); });
  e.src="/img/"+p+"dc_accueil.webp"; e.alt="Tableau de bord de DigiGestion en "+nom;
  d.src="/img/"+p+"doc_facture.webp"; d.alt="Facture DigiGestion en "+nom;
}); });
$$("[data-vers]").forEach(function(a){ a.addEventListener("click", function(ev){
  var c=document.getElementById(a.getAttribute("data-vers")); if(c){ ev.preventDefault(); c.scrollIntoView({behavior:"smooth"}); }
}); });

/* ------------------- Informations : trois sous-onglets ------------------- */
$$("[data-info-tab]").forEach(function(b){ b.addEventListener("click", function(){
  var id=b.getAttribute("data-info-tab"), img=$("#infoShot");
  $$("[data-info-tab]").forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); });
  img.setAttribute("data-shot", id); img.src=shotSrc(id);
}); });

/* ------------------- Mode comptable : fichier / réglages (1.26.0) ------------------- */
$$("[data-compta-shot]").forEach(function(b){ b.addEventListener("click", function(){
  var id=b.getAttribute("data-compta-shot"), img=$("#comptaShot");
  $$("[data-compta-shot]").forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true":"false"); });
  img.setAttribute("data-shot", id); img.src=shotSrc(id);
  img.setAttribute("width", id==="doc_export_comptable" ? "1728" : "1020"); img.setAttribute("height", id==="doc_export_comptable" ? "771" : "1470");
}); });

/* ------------------- Scan par téléphone : démonstration ------------------- */
(function(){
  var go=$("#scanGo"); if(!go) return;
  var stage=$(".scan-stage"), paper=$("#scanPaper"), fields=$("#scanFields"), alerts=$("#scanAlerts"),
      state=$("#scanState"), valider=$("#scanValider"), client=$("#scanClient"), titre=$("#scanTitle");
  var doc="cheque", timers=[];
  var DOCS={
    cheque:{titre:"Chèque scanné — à valider", papier:'<div class="b"></div><i class="m"></i><i class="s"></i><span class="amt">9 800,00</span><i class="s"></i><i class="m"></i>',
      champs:[["Client","Couture Imane",1],["Montant (DH)","9 800,00"],["N° du chèque","3412345"],["Banque","Banque de démonstration"],["Date écrite sur le chèque","15/12/2026",0,1],["Mode de paiement","Chèque à échéance"]],
      raison:"Même nom que sur le document — à confirmer",
      alertes:[["w","⚠ Chèque postdaté : la date est dans le futur."],["o","✓ Montant en chiffres = montant en lettres"]],
      fin:"Paiement enregistré dans la fiche de Couture Imane, échéance au 15/12/2026."},
    effet:{titre:"Effet scanné — à valider", papier:'<div class="b"></div><i class="s"></i><i class="m"></i><span class="amt">12 000,00</span><i class="m"></i>',
      champs:[["Client","Confection Atlas Sud",1],["Montant (DH)","12 000,00"],["N° de l'effet","LC9910150"],["Banque","Banque de démonstration"],["Échéance","31/12/2026"],["Mode de paiement","Effet"]],
      raison:"Compte déjà rattaché à ce client lors d'un scan précédent",
      alertes:[["o","✓ Montant en chiffres = montant en lettres"]],
      fin:"Effet enregistré « En attente » : il apparaît dans l'échéancier au 31/12/2026."},
    bl:{titre:"Bon de livraison scanné — à valider", papier:'<div class="b"></div><i class="m"></i><i></i><i></i><i></i><i class="s"></i><i></i><i class="m"></i><span class="amt">14 100,00</span>',
      champs:[["Client","Atelier Bennani",1],["N° du BL","BL-0772"],["Jacquard Royal · Tissage","120 m × 55,00"],["Satin Duchesse · Tissus importés","150 m × 37,00",0,1],["Djellaba Brodée · Broderie","3 u. × 650,00"],["Total lu","14 100,00 DH"]],
      raison:"Client choisi sur le téléphone",
      alertes:[["w","⚠ Quantité peu lisible sur la ligne 2 : vérifiez."],["o","✓ Total des lignes = total écrit sur le BL"]],
      fin:"Le « Nouveau bon de livraison » s'ouvre déjà rempli, l'activité de chaque article comprise."}
  };
  function later(fn,ms){ timers.push(setTimeout(fn,ms)); }
  function stop(){ timers.forEach(clearTimeout); timers=[]; stage.classList.remove("scanning","sending"); }
  window.scanStop=stop;
  function reset(){
    stop(); var d=DOCS[doc];
    titre.textContent=d.titre; paper.className="paper-doc"+(doc==="bl"?" bl":""); paper.innerHTML=d.papier;
    fields.innerHTML=d.champs.map(function(c){ return '<label class="sf'+(c[0]==="Client"?" full":"")+'">'+c[0]+'<b></b></label>'; }).join("");
    alerts.innerHTML=""; client.textContent=""; valider.disabled=true; valider.textContent="Valider";
    state.textContent="En attente d'un document… Cliquez « Lancer le scan ».";
    go.disabled=false;
  }
  function type(el,txt,done){
    if(reduce){ el.textContent=txt; if(done) done(); return; }
    var i=0; el.classList.add("typing");
    (function step(){ el.textContent=txt.slice(0,++i); if(i<txt.length) later(step,22); else { el.classList.remove("typing"); if(done) done(); } })();
  }
  function run(){
    reset(); go.disabled=true; var d=DOCS[doc];
    stage.classList.add("scanning"); state.textContent="Le téléphone photographie le document…";
    later(function(){ stage.classList.remove("scanning"); stage.classList.add("sending"); state.textContent="Envoi et lecture en cours…"; }, reduce?100:2300);
    later(function(){
      stage.classList.remove("sending"); state.textContent="Document lu — vérifiez puis validez.";
      var boxes=$$(".sf",fields), k=0;
      (function next(){
        if(k>=d.champs.length){
          client.textContent=d.raison;
          alerts.innerHTML=d.alertes.map(function(a){ return '<div class="'+a[0]+'">'+a[1]+'</div>'; }).join("");
          valider.disabled=false; valider.focus({preventScroll:true}); return;
        }
        var c=d.champs[k], box=boxes[k]; if(c[3]) box.classList.add("doute");
        type($("b",box), c[1], function(){ k++; later(next, reduce?0:120); });
      })();
    }, reduce?200:3400);
  }
  valider.addEventListener("click", function(){
    valider.disabled=true; valider.textContent="Validé";
    state.innerHTML='<span class="scan-done"><svg style="width:18px;height:18px"><use href="#i-check"/></svg>'+DOCS[doc].fin+'</span>';
    go.disabled=false;
  });
  go.addEventListener("click", run);
  $("#scanReset").addEventListener("click", reset);
  $$("[data-doc]").forEach(function(b){ b.addEventListener("click", function(){
    doc=b.getAttribute("data-doc");
    $$("[data-doc]").forEach(function(x){ x.setAttribute("aria-pressed", x===b?"true":"false"); });
    reset();
  }); });
  reset();
})();

/* ------------------------------ Visionneuse ------------------------------ */
var lb=$("#lb"), lbList=[], lbI=0, lastFocus=null;
function lbShow(){ var it=lbList[lbI]; $("#lbImg").src=it.src; $("#lbImg").alt=it.t; $("#lbT").textContent=it.t; $("#lbD").textContent=it.d||""; }
function lbOpen(list,i){ lbList=list; lbI=i; lastFocus=document.activeElement; lbShow(); lb.classList.add("open"); $("#lbClose").focus(); document.body.style.overflow="hidden"; }
function lbClose(){ lb.classList.remove("open"); document.body.style.overflow=""; if(lastFocus) lastFocus.focus(); }
function lbStep(d){ lbI=(lbI+d+lbList.length)%lbList.length; lbShow(); }
$("#lbClose").addEventListener("click", lbClose);
$("#lbPrev").addEventListener("click", function(){lbStep(-1);});
$("#lbNext").addEventListener("click", function(){lbStep(1);});
lb.addEventListener("click", function(e){ if(e.target===lb || e.target.classList.contains("stage")) lbClose(); });
document.addEventListener("keydown", function(e){
  if(!lb.classList.contains("open")){ if(e.key==="Enter" && e.target.matches && e.target.matches(".gallery figure")) e.target.click(); return; }
  if(e.key==="Escape") lbClose(); if(e.key==="ArrowRight") lbStep(1); if(e.key==="ArrowLeft") lbStep(-1);
});
document.addEventListener("click", function(e){
  var fig=e.target.closest(".gallery figure");
  if(fig){ var vis=$$(".gallery figure:not(.hide)"); lbOpen(vis.map(function(f){ var im=$("img",f); return {src:im.src,t:$("b",f).textContent,d:$("span",f).textContent}; }), vis.indexOf(fig)); return; }
  var z=e.target.closest(".zoomable");
  if(z){ var page=z.closest(".page"); var zs=$$(".zoomable",page);
    lbOpen(zs.map(function(im){ var cap = im.id==="tourImg" ? {t:$("#tourH").textContent,d:$("#tourP").textContent} : {t:im.alt,d:""}; return {src:im.src,t:cap.t,d:cap.d}; }), zs.indexOf(z)); }
});

/* ------------------------------ Montant en lettres ------------------------------ */
var U=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"];
function lt100(n,acc){ if(acc===undefined) acc=true;
  if(n<17) return U[n]; if(n<20) return "dix-"+U[n-10];
  var d=Math.floor(n/10), u=n%10;
  if(d===7){ if(n===71) return "soixante et onze"; return "soixante-"+lt100(n-60); }
  if(d===8){ if(u===0) return acc?"quatre-vingts":"quatre-vingt"; return "quatre-vingt-"+lt100(u); }
  if(d===9) return "quatre-vingt-"+lt100(n-80);
  var m={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"}[d];
  if(u===0) return m; if(u===1) return m+" et un"; return m+"-"+lt100(u);
}
function lt1000(n,acc){ if(acc===undefined) acc=true; if(n<100) return lt100(n,acc);
  var c=Math.floor(n/100), r=n%100, p= c===1 ? "cent" : U[c]+" cent"; if(r===0 && c>1 && acc) p+="s"; return r===0 ? p : p+" "+lt100(r,acc); }
function entier(n){ if(n<1000) return lt1000(n);
  var g=[], md=Math.floor(n/1e9); n%=1e9; var mi=Math.floor(n/1e6); n%=1e6; var k=Math.floor(n/1000), r=n%1000;
  if(md) g.push(lt1000(md)+" milliard"+(md>1?"s":"")); if(mi) g.push(lt1000(mi)+" million"+(mi>1?"s":""));
  if(k) g.push(k===1?"mille":lt1000(k,false)+" mille"); if(r) g.push(lt1000(r)); return g.join(" ")||"zéro"; }
function enLettres(v){
  var c=Math.round(Math.max(0,v)*100), e=Math.floor(c/100), ct=c%100, txt;
  if(e===0 && ct) txt=entier(ct)+(ct===1?" centime":" centimes");
  else { txt=entier(e)+(e && e%1e6===0 ? " de":"")+" "+(e<2?"dirham":"dirhams"); if(ct) txt+=" et "+entier(ct)+(ct===1?" centime":" centimes"); }
  return txt.charAt(0).toUpperCase()+txt.slice(1);
}

/* ------------------------------ Simulateur BL ------------------------------ */
var ART = {
  "Jacquard Royal":{u:"m",base:55,sp:52,act:"Tissage"},
  "Brocart Doré":{u:"m",base:89,sp:86,act:"Tissage"},
  "Satin Duchesse":{u:"m",base:42,sp:40,act:"Tissus importés"},
  "Crêpe Georgette":{u:"m",base:34,act:"Tissus importés"},
  "Velours Côtelé":{u:"m",base:48,act:"Tissus importés"},
  "Mousseline Soie":{u:"m",base:65,act:"Tissus importés"},
  "Organza Brodé":{u:"m",base:78,act:"Broderie"},
  "Lin Naturel":{u:"m",base:39,sp:37,act:"Tissage"},
  "Djellaba Brodée":{u:"u.",base:650,act:"Broderie"},
  "Caftan Sfifa":{u:"u.",base:1250,act:"Broderie"}
};
var DEPOTS=["Magasin Derb Omar","Dépôt Fès","Entrepôt Tanger"];
var STOCK={}, SEUIL={};
(function(){ var seed=[[620,980,300,300],[260,120,95,150],[745,965,120,250],[410,305,880,200],[385,105,720,180],[405,415,270,120],[450,360,210,100],[355,580,570,220],[101,11,71,25],[19,8,12,15]];
  Object.keys(ART).forEach(function(a,i){ STOCK[a]={}; DEPOTS.forEach(function(d,j){ STOCK[a][d]=seed[i][j]; }); SEUIL[a]=seed[i][3]; }); })();
var rows=[], rid=0;
function addRow(a,q,src,dirty){
  var r={id:++rid, art:a||"", q:q||0, src:src||DEPOTS[0], price:0, dirty:!!dirty, rt:"", rv:0};
  if(r.art){ var s=suggest(r.art); r.price=s.p; }
  rows.push(r); return r;
}
function suggest(a){ var x=ART[a]; if(!x) return {p:0,k:""}; return x.sp ? {p:x.sp,k:"spécial"} : {p:x.base,k:"base"}; }
function montant(r){ var m=r.q*r.price; if(r.rt==="Prix/m" && r.rv) m=r.q*r.rv; else if(r.rt==="Montant" && r.rv) m=Math.max(0,m-r.rv); return m; }
function opts(list,sel,empty){ return (empty?'<option value="">— Article —</option>':'')+list.map(function(v){ return '<option'+(v===sel?' selected':'')+'>'+v+'</option>'; }).join(""); }
function renderBL(newId){
  var tb=$("#blBody"); tb.innerHTML="";
  rows.forEach(function(r){
    var tr=document.createElement("tr"); if(r.id===newId) tr.className="new";
    var s=suggest(r.art), u=ART[r.art]?ART[r.art].u:"";
    tr.innerHTML='<td><select class="in" aria-label="Article" data-k="art">'+opts(Object.keys(ART),r.art,true)+'</select></td>'+
      '<td><select class="in" aria-label="Dépôt source" data-k="src">'+opts(DEPOTS,r.src)+'</select></td>'+
      '<td class="num"><input class="in n" type="number" min="0" step="1" aria-label="Quantité" data-k="q" value="'+(r.q||"")+'"> <span style="color:var(--ink-3);font-size:12px">'+u+'</span></td>'+
      '<td class="num"><input class="in n" type="number" min="0" step="0.5" aria-label="Prix unitaire" data-k="price" value="'+(r.price||"")+'">'+(r.art && !r.dirty && s.k ? '<div style="font:600 11px var(--f-body);color:var(--teal);margin-top:2px">prix '+s.k+'</div>' : '')+'</td>'+
      '<td><div style="display:flex;gap:4px"><select class="in" aria-label="Type de remise" data-k="rt" style="min-width:92px"><option value="">Aucune</option><option'+(r.rt==="Prix/m"?" selected":"")+'>Prix/m</option><option'+(r.rt==="Montant"?" selected":"")+'>Montant</option></select>'+(r.rt?'<input class="in n" type="number" min="0" step="0.5" aria-label="Remise" data-k="rv" value="'+(r.rv||"")+'" style="max-width:76px">':'')+'</div></td>'+
      '<td class="num"><b>'+fmt(montant(r))+'</b></td>'+
      '<td><button class="del" type="button" aria-label="Supprimer la ligne"><svg><use href="#i-trash"/></svg></button></td>';
    $$("[data-k]",tr).forEach(function(el){
      el.addEventListener(el.tagName==="SELECT"?"change":"input", function(){
        var k=el.getAttribute("data-k"), v=el.value;
        if(k==="art"){ r.art=v; if(!r.dirty || !r.price){ r.price=suggest(v).p; r.dirty=false; } renderBL(); return; }
        if(k==="src"||k==="rt"){ r[k]=v; renderBL(); return; }
        r[k]=parseFloat(v.replace(",", "."))||0; if(k==="price") r.dirty=true;
        tr.querySelector("td.num b").textContent=fmt(montant(r)); totals();
      });
    });
    $(".del",tr).addEventListener("click", function(){ rows=rows.filter(function(x){return x!==r;}); renderBL(); });
    tb.appendChild(tr);
  });
  totals();
}
function totals(){
  var tva=Math.max(0, parseFloat($("#blTva").value)||0), ttcC=0, n=0, used={};
  rows.forEach(function(r){ if(r.art && r.q>0){ n++; ttcC+=Math.round(montant(r)*100); var k=r.art+"|"+r.src; used[k]=(used[k]||0)+r.q; } });
  var htC= tva>0 ? Math.round(ttcC/(1+tva/100)) : ttcC;
  $("#blLines").textContent=n; $("#blHT").textContent=dh(htC/100); $("#blTVA").textContent=dh((ttcC-htC)/100); $("#blTTC").textContent=dh(ttcC/100);
  $("#blWords").textContent = ttcC ? enLettres(ttcC/100) : "—";
  var box=$("#blStock"); box.innerHTML="";
  var keys=Object.keys(used);
  if(!keys.length){ box.innerHTML='<div class="empty">Choisissez un article : son stock apparaît ici.</div>'; return; }
  keys.forEach(function(k){
    var p=k.split("|"), a=p[0], d=p[1], avant=STOCK[a][d], apres=avant-used[k], se=SEUIL[a], max=Math.max(avant, se*1.6, 1);
    var low=apres<se, row=document.createElement("div"); row.className="srow"+(low?" low":"");
    row.innerHTML='<span>'+a+' <span style="color:var(--ink-3)">· '+d+'</span></span><b>'+fmt(apres).replace(",00","")+' '+ART[a].u+(low?' · sous le seuil':'')+'</b><div class="bar"><i style="width:'+Math.max(0,Math.min(100,apres/max*100))+'%"></i><u style="left:'+Math.min(100,se/max*100)+'%"></u></div>';
    box.appendChild(row);
  });
}
if($("#blBody")){
$("#blAdd").addEventListener("click", function(){ var r=addRow(); renderBL(r.id); var s=$$("#blBody select[data-k=art]"); if(s.length) s[s.length-1].focus(); });
$("#blTva").addEventListener("input", totals);
addRow("Jacquard Royal",120); addRow("Brocart Doré",45); addRow("Djellaba Brodée",6); renderBL();
}

/* ------------------------- Simulateur Solde / Instance ------------------------- */
(function(){
  if(!$("#siBtns")) return;
  var ops=[], solde=0, inst=0, chqNo=3418070, d=new Date(2026,9,6);
  var COL={liv:"#1f5fae",pay:"#1e7d46",enc:"#00796b",imp:"#b3261e"};
  function day(){ d=new Date(d.getTime()+86400000*3); return ("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2)+"/"+d.getFullYear(); }
  function bump(id){ var g=$(id); g.classList.remove("bump"); void g.offsetWidth; g.classList.add("bump"); }
  function paint(){
    $("#vSolde").textContent=dh(solde); $("#vInst").textContent=dh(inst);
    $("#vSolde").style.color= solde>0 ? "var(--danger)" : (solde<0 ? "var(--ok)" : "var(--ink)");
    $("#vInst").style.color= inst>0 ? "var(--danger)" : (inst<0 ? "var(--ok)" : "var(--ink)");
    var ul=$("#siOps"); ul.innerHTML="";
    if(!ops.length){ ul.innerHTML='<li class="empty" style="display:block">Aucune opération pour l\'instant.</li>'; }
    ops.slice().reverse().forEach(function(o){ var li=document.createElement("li"); if(o.done) li.className="done";
      li.innerHTML='<i style="background:'+o.c+'"></i><span><span class="t" style="color:'+o.c+'">'+o.t+'</span> <span style="color:var(--ink-3)">'+o.date+'</span><br><span style="font-size:13px;color:var(--ink-2)">'+o.info+'</span></span><span class="m">'+o.m+'</span>'; ul.appendChild(li); });
    var pend=ops.filter(function(o){return o.kind==="chq" && o.state==="att";}).length;
    var lastChq=ops.filter(function(o){return o.kind==="chq" && o.state!=="imp";}).length;
    $('[data-act="enc"]').disabled=!pend; $('[data-act="imp"]').disabled=!lastChq;
    $$("#siBtns button").forEach(function(b){ b.style.opacity=b.disabled?.45:1; b.style.cursor=b.disabled?"not-allowed":"pointer"; });
  }
  var hints={
    liv:"Une livraison augmente le Solde ET l'Instance : le client vous doit cette somme.",
    chq:"Le chèque remis baisse le Solde tout de suite, mais PAS l'Instance : l'argent n'est pas encore sur votre compte.",
    enc:"À l'encaissement, l'Instance baisse à son tour. La ligne du chèque reste visible, grisée, pour la traçabilité.",
    imp:"Chèque impayé : son effet est annulé, le Solde (et l'Instance s'il était encaissé) remontent.",
    esp:"Un paiement en espèces est encaissé immédiatement : il baisse les deux à la fois.",
    reset:"Commencez par une livraison."
  };
  $("#siBtns").addEventListener("click", function(e){
    var b=e.target.closest("button[data-act]"); if(!b||b.disabled) return; var a=b.getAttribute("data-act");
    if(a==="reset"){ ops=[]; solde=inst=0; d=new Date(2026,9,6); }
    if(a==="liv"){ solde+=12000; inst+=12000; ops.push({kind:"liv",t:"Livraison",c:COL.liv,date:day(),info:"BL "+(2046+ops.length)+" · Jacquard Royal 120 m + Brocart Doré 60 m",m:"+"+dh(12000)}); }
    if(a==="chq"){ chqNo+=Math.floor(Math.random()*900)+11; var ech=new Date(d.getTime()+86400000*60);
      solde-=8000; ops.push({kind:"chq",state:"att",no:chqNo,t:"Paiement",c:COL.pay,date:day(),info:"Chèque à échéance n° "+chqNo+" · En attente · échéance "+("0"+ech.getDate()).slice(-2)+"/"+("0"+(ech.getMonth()+1)).slice(-2),m:"−"+dh(8000)}); }
    if(a==="enc"){ var c=ops.filter(function(o){return o.kind==="chq"&&o.state==="att";})[0]; var dt=day();
      c.state="enc"; c.done=true; c.info+=" · ✓ encaissé le "+dt; inst-=8000;
      ops.push({kind:"enc",t:"Encaissement",c:COL.enc,date:dt,info:"Chèque n° "+c.no+" encaissé",m:"−"+dh(8000)}); }
    if(a==="imp"){ var all=ops.filter(function(o){return o.kind==="chq"&&o.state!=="imp";}); var c2=all[all.length-1];
      solde+=8000; if(c2.state==="enc") inst+=8000; c2.state="imp";
      ops.push({kind:"imp",t:"Impayé",c:COL.imp,date:day(),info:"Chèque n° "+c2.no+" revenu impayé",m:"+"+dh(8000)}); }
    if(a==="esp"){ solde-=2000; inst-=2000; ops.push({kind:"esp",t:"Paiement",c:COL.pay,date:day(),info:"Espèce · Encaissé",m:"−"+dh(2000)}); }
    $("#siHint").textContent=hints[a]; bump("#gSolde"); if(a!=="chq") bump("#gInst"); paint();
  });
  paint();
})();

/* ------------------------- Calculateur de temps ------------------------- */
(function(){
  if(!$("#rBL")) return;
  function calc(){
    var bl=+$("#rBL").value, ch=+$("#rCh").value, mn=+$("#rMin").value, inv=+$("#rInv").value;
    $("#oBL").textContent=bl; $("#oCh").textContent=ch; $("#oMin").textContent=mn; $("#oInv").textContent=inv;
    var min = (Math.max(0,mn-2)*bl + 3*ch)*4.3 + inv*60*0.5;
    var h=Math.round(min/60);
    $("#oHours").textContent=h+" h"; var j=Math.round(min/60/8*10)/10;
    $("#oDays").textContent="soit "+String(j).replace(".",",")+" journée"+(j>=2?"s":"")+" de travail de 8 h";
  }
  ["#rBL","#rCh","#rMin","#rInv"].forEach(function(s){ $(s).addEventListener("input",calc); }); calc();
})();

/* ------------------------- Simulation réseau ------------------------- */
var netTimer=null, netOn=true, q1=0, q2=0, blNo=1050;
function nlog(msg,cls){ var l=$("#netLog"); if(!l) return; var t=new Date(), hh=("0"+t.getHours()).slice(-2)+":"+("0"+t.getMinutes()).slice(-2)+":"+("0"+t.getSeconds()).slice(-2);
  var p=document.createElement("div"); if(cls) p.className=cls; p.textContent=hh+"  "+msg; l.appendChild(p); l.scrollTop=l.scrollHeight; while(l.children.length>40) l.removeChild(l.firstChild); }
function packet(pathId, reverse, color, done){
  var path=$("#"+pathId), len=path.getTotalLength(), c=document.createElementNS("http://www.w3.org/2000/svg","circle");
  c.setAttribute("r",7); c.setAttribute("fill",color); $("#packets").appendChild(c);
  var t0=null, dur=reduce?1:900;
  function st(ts){ if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/dur), k=reverse?1-p:p, pt=path.getPointAtLength(len*k); c.setAttribute("cx",pt.x); c.setAttribute("cy",pt.y);
    if(p<1) requestAnimationFrame(st); else { c.remove(); if(done) done(); } }
  requestAnimationFrame(st);
}
function netPaint(){
  $("#mainDot").setAttribute("fill", netOn ? "#5fe3a0" : "#ff7d71");
  [["#s1txt","#s1q",q1],["#s2txt","#s2q",q2]].forEach(function(s){
    $(s[0]).textContent = netOn ? "En ligne" : "Hors ligne"; $(s[0]).setAttribute("fill", netOn ? "var(--ok)" : "var(--danger)");
    $(s[1]).textContent = s[2]+" en attente"; });
  ["#l1","#l2"].forEach(function(l){ $(l).setAttribute("stroke", netOn ? "var(--aqua)" : "var(--line)"); $(l).setAttribute("stroke-dasharray", netOn ? "" : "6 8"); });
  $("#netCut span").textContent = netOn ? "Éteindre le poste principal" : "Rallumer le poste principal";
}
function netSave(who){
  blNo++; var from= who===1 ? "l1" : "l2", to= who===1 ? "l2" : "l1", name= who===1 ? "Magasin" : "Bureau", other= who===1 ? "Bureau" : "Magasin";
  if(!netOn){ if(who===1) q1++; else q2++; netPaint(); nlog(name+" · BL "+blNo+" enregistré hors ligne, gardé sur le poste.","w"); return; }
  nlog(name+" · BL "+blNo+" enregistré, envoi au poste principal…");
  packet(from,true,"#1fb5b8",function(){ nlog("Poste principal · BL "+blNo+" reçu, stock du dépôt mis à jour."); packet(to,false,"#f3c06b",function(){ nlog(other+" · BL "+blNo+" reçu, solde du client recalculé.","g"); }); });
}
function netStart(){
  if(!$("#net") || netTimer) return; netPaint();
  if(!$("#netLog").children.length) nlog("Synchronisation automatique active (toutes les 15 s).","g");
  netTimer=setInterval(function(){ if(netOn && document.visibilityState==="visible"){ nlog("Synchro auto · 3 postes à jour.","g"); } }, 9000);
}
function netStop(){ clearInterval(netTimer); netTimer=null; }
if($("#net")){
  $("#netAdd1").addEventListener("click", function(){ netSave(1); });
  $("#netAdd2").addEventListener("click", function(){ netSave(2); });
  $("#netCut").addEventListener("click", function(){
    netOn=!netOn; netPaint();
    if(!netOn){ nlog("Poste principal éteint. Les postes secondaires passent en « Hors ligne ».","w"); return; }
    nlog("Poste principal de retour. Reconnexion automatique des comptes…","g");
    var n1=q1, n2=q2; q1=q2=0; netPaint();
    for(var i=0;i<n1;i++) setTimeout(function(){ packet("l1",true,"#1fb5b8"); }, i*250);
    for(var j=0;j<n2;j++) setTimeout(function(){ packet("l2",true,"#1fb5b8"); }, j*250);
    setTimeout(function(){ nlog("Envoyé : "+(n1+n2)+" saisie(s) faite(s) hors ligne. Reçu : tout ce qui a changé ailleurs.","g"); }, 1000);
  });
}

/* ------------------------- Contact ------------------------- */
$$(".copy").forEach(function(b){ b.addEventListener("click", function(){
  var v=b.getAttribute("data-copy");
  var ok=function(){ toast("Copié : "+v); };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(v).then(ok, function(){ fallbackSel(b); }); } else fallbackSel(b);
}); });
function fallbackSel(b){ var el=b.closest(".ccard").querySelector(".val"); var r=document.createRange(); r.selectNodeContents(el); var s=getSelection(); s.removeAllRanges(); s.addRange(r); toast("Sélectionné : faites Ctrl+C"); }
var via="wa";
$$("#cf button[type=submit]").forEach(function(b){ b.addEventListener("click", function(){ via=b.getAttribute("data-via"); }); });
if($("#cf")) $("#cf").addEventListener("submit", function(e){
  e.preventDefault();
  var f=function(id){ return ($(id).value||"").trim(); };
  var lines=["Bonjour, je vous contacte depuis le site DigiGestion.","","Objet : "+f("#cfSubject")];
  if(f("#cfName")) lines.push("Nom : "+f("#cfName")); if(f("#cfCo")) lines.push("Entreprise : "+f("#cfCo")); if(f("#cfCity")) lines.push("Ville : "+f("#cfCity"));
  lines.push("Nombre de postes : "+(f("#cfPosts")||"1")); if(f("#cfMsg")){ lines.push(""); lines.push(f("#cfMsg")); }
  var txt=lines.join("\n");
  if(via==="mail") openLink("mailto:"+MAIL+"?subject="+encodeURIComponent("DigiGestion — "+f("#cfSubject"))+"&body="+encodeURIComponent(txt));
  else openLink("https://wa.me/"+WA+"?text="+encodeURIComponent(txt));
  toast(via==="mail" ? "Votre messagerie s'ouvre avec le message prêt." : "WhatsApp s'ouvre avec le message prêt.");
});

/* ------------------------- Démarrage ------------------------- */
setShotTheme(shotTheme);
route();
})();
(function(){
var L=window.DIGI_LANG||"fr", ICI=document.body.getAttribute("data-page");
document.querySelectorAll(".lang-btn").forEach(function(b){
  if(b.dataset.lang===L){ b.dataset.lang="fr"; b.lang="fr"; b.textContent="FR"; }
  b.addEventListener("click",function(){ try{localStorage.setItem("digi-langue",b.dataset.lang);}catch(e){} location.href={fr:"/",en:"/en/",ary:"/darija/"}[b.dataset.lang]+(ICI==="accueil"?"":ICI+"/")+location.hash; });
});
document.querySelectorAll("[data-lang-lien]").forEach(function(a){ a.addEventListener("click",function(){ try{localStorage.setItem("digi-langue",a.getAttribute("data-lang-lien"));}catch(e){} }); });
if(L==="fr"||!window.DIGI_DICT) return;
document.querySelectorAll("option").forEach(function(o){ if(!o.hasAttribute("value")) o.value=o.textContent.trim(); });
var EN=L==="en", RX=[
 [/^(\d+) en attente$/, EN?"$1 pending":"$1 كيتسناو"],
 [/^soit (\S+) journées? de travail(.*)$/, EN?"that is $1 working day(s)":"يعني $1 يوم ديال الخدمة"],
 [/^BL lié : (.*)$/, EN?"Linked note: $1":"البون المربوط: $1"]];
window.DIGI_DICT.then(function(D){
  function t(s){ var k=s.trim().replace(/\s+/g," "); if(!k) return null; if(Object.prototype.hasOwnProperty.call(D,k)) return D[k];
    for(var i=0;i<RX.length;i++) if(RX[i][0].test(k)) return k.replace(RX[i][0],RX[i][1]); return null; }
  /* Darija : un numéro ou un montant avec des espaces doit rester dans le bon sens. */
  function ltr(s){ return EN||s.indexOf("\u2066")>=0 ? s : s.replace(/[+−-]?\d[\d.,]*(?:[ \u00a0\u202f]\d[\d.,]*)+(?:[ \u00a0]DH)?|\d[\d.,]*[ \u00a0]DH/g,"\u2066$&\u2069"); }
  function skip(p){ if(!p||p.closest("script,style,code,[data-langue],[data-lang-lien],.lang-btn,#aiLog")) return true; return false; }
  function node(n){ var p=n.parentElement; if(skip(p)) return; var s=n.nodeValue, r=t(s); if(r===null){ var z=ltr(s); if(z!==s) n.nodeValue=z; return; } var k=s.trim();
    /* Guide des imports : les noms de colonnes restent en français, le logiciel les attend ainsi. */
    if(k.length<18 && p.closest("[data-page=guide] table") && !/^(Colonne|À écrire|Aussi accepté|obligatoire|vide|avec accent)$/.test(k)) return;
    n.nodeValue=ltr(s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0]); }
  function walk(e){ if(e.nodeType===3){ node(e); return; } if(e.nodeType!==1) return;
    var w=document.createTreeWalker(e,4), a=[], n; while(n=w.nextNode()) a.push(n); a.forEach(node);
    [e].concat([].slice.call(e.querySelectorAll("[placeholder],[aria-label],[title]"))).forEach(function(x){ if(!x.getAttribute) return; ["placeholder","aria-label","title"].forEach(function(k){ var v=x.getAttribute(k), r=v&&t(v); if(r) x.setAttribute(k,r); }); }); }
  walk(document.body);
  var o=new MutationObserver(function(m){ m.forEach(function(x){ if(x.type==="characterData") node(x.target); else [].forEach.call(x.addedNodes,walk); }); });
  o.observe(document.body,{childList:true,subtree:true,characterData:true});
}).catch(function(){}).then(function(){ document.documentElement.classList.remove("tr-wait"); });
})();
