/* Fabriqué par outils/generer_site.py, ne pas modifier. db4643d6bf9f */
(function(){
"use strict";
var $ = function(s,c){ return (c||document).querySelector(s); };
var $$ = function(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

/* ---------- Sommaire : défilement vers la section, sans changer de page ---------- */
$$(".g-toc a").forEach(function(a){
  a.addEventListener("click", function(e){
    e.preventDefault();
    var t=document.getElementById(a.getAttribute("data-g")); if(t) t.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
if("IntersectionObserver" in window){
  var obs=new IntersectionObserver(function(ents){ ents.forEach(function(en){ if(en.isIntersecting){ $$(".g-toc a").forEach(function(a){ a.classList.toggle("on", a.getAttribute("data-g")===en.target.id); }); } }); },{rootMargin:"-30% 0px -60% 0px"});
  $$(".g-main > .g-block").forEach(function(b){ obs.observe(b); });
}

/* ---------- Lecture des tableurs (SheetJS chargé seulement sur cette page) ---------- */
var xlsxState=0, xlsxWait=[];
window.loadXLSX=function(cb){
  if(window.XLSX){ if(cb) cb(); return; }
  if(cb) xlsxWait.push(cb);
  if(xlsxState) return; xlsxState=1;
  var s=document.createElement("script"); s.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
  s.onload=function(){ xlsxState=2; xlsxWait.splice(0).forEach(function(f){f();}); };
  s.onerror=function(){ xlsxState=0; xlsxWait.splice(0).forEach(function(f){f(new Error("lib"));}); };
  document.head.appendChild(s);
};

function norm(s){ return String(s==null?"":s).normalize("NFKD").replace(/[̀-ͯ]/g,"").trim().toLowerCase(); }
function isEmpty(v){ return v===null || v===undefined || String(v).trim()===""; }
function txt(v){ if(v instanceof Date) return v.toLocaleDateString("fr-FR"); return v==null ? "" : String(v); }
function pyFloat(s){ s=String(s).trim(); if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) return NaN; return parseFloat(s); }

function parseCSV(text, ext){
  var sep = ext===".tsv" ? "\t" : ((text.split(";").length > text.split(",").length) ? ";" : ",");
  var rows=[], row=[], cur="", q=false;
  for(var i=0;i<text.length;i++){
    var c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){ cur+='"'; i++; } else q=false; } else cur+=c; continue; }
    if(c==='"' && cur===""){ q=true; continue; }
    if(c===sep){ row.push(cur); cur=""; continue; }
    if(c==="\r") continue;
    if(c==="\n"){ row.push(cur); rows.push(row); row=[]; cur=""; continue; }
    cur+=c;
  }
  if(cur!=="" || row.length){ row.push(cur); rows.push(row); }
  return rows;
}

/* ---------- Règles, reprises du code de Digi 1.18 ---------- */
var A_CLIENTS={"nom":"Nom","client":"Nom","nom client":"Nom","nom du client":"Nom","code client":"Code client","code":"Code client","ville":"Ville","commercial":"Commercial","telephone":"Téléphone","tel":"Téléphone","adresse":"Adresse","notes":"Notes","note":"Notes","solde":"Solde initial","solde initial":"Solde initial","solde initiale":"Solde initial","intitule solde":"Solde initial","instance":"Instance initiale","instance initial":"Instance initiale","instance initiale":"Instance initiale"};
var A_TARIFS={"client":"Client","nom client":"Client","article":"Article","nom article":"Article","prix":"Prix","prix de base":"Prix de base","prix base":"Prix de base","prix special":"Prix spécial","prix client":"Prix spécial"};
var A_STOCK={"article":"Article","nom article":"Article","depot":"Dépôt","magasin":"Dépôt","entrepot":"Dépôt","quantite":"Quantité","stock":"Quantité","qte":"Quantité","seuil":"Seuil","seuil reappro":"Seuil","seuil de reapprovisionnement":"Seuil","unite":"Unité","prix de revient":"Prix de revient","prix revient":"Prix de revient","prix de cout":"Prix de revient","prix de coutant":"Prix de revient","cout":"Prix de revient","cout de revient":"Prix de revient","cout unitaire":"Prix de revient"};
var NAMES={clients:"Clients",articles:"Articles & activités",tarifs:"Tarifs",echeances:"Échéances",stock:"Stock initial"};

function mapHeads(heads, alias, n){ var m={}, cols=[]; heads.forEach(function(h,i){ var k=(n||norm)(h); var t=alias[k]; if(t && m[t]===undefined) m[t]=i; cols.push({h:h,t:t}); }); return {m:m,cols:cols}; }
function detect(heads){
  var n=heads.map(norm), raw=heads.map(function(h){ return String(h).trim().toLowerCase(); });
  var has=function(k){ return n.indexOf(k)>=0; };
  if(raw.some(function(h){return h.indexOf("datesaisie")>=0||h.indexOf("montantreg")>=0||h.indexOf("dateecheance")>=0;})) return "echeances";
  var st=mapHeads(heads,A_STOCK).m; if(st["Dépôt"]!==undefined && st["Quantité"]!==undefined) return "stock";
  var n2=heads.map(function(h){ return norm(h).replace(/[-_]/g," "); });
  if((n2.indexOf("article")>=0||n2.indexOf("nom article")>=0) && (n2.indexOf("activite")>=0||n2.indexOf("categorie")>=0)) return "articles";
  if(has("article")||has("nom article")) return "tarifs";
  return "clients";
}

function tarifNombre(v){
  if(isEmpty(v)) return null;
  if(typeof v==="number") return v;
  var s=String(v).trim().split(" ").join("").replace("€","").split("DH").join("");
  if(s.indexOf(",")>=0 && s.indexOf(".")>=0){ s = s.lastIndexOf(",")>s.lastIndexOf(".") ? s.split(".").join("").replace(",",".") : s.split(",").join(""); }
  else s=s.split(",").join(".");
  if(!s) return null; var f=pyFloat(s); return isNaN(f)?undefined:f;
}
function stockNombre(v){
  if(isEmpty(v)) return null; if(typeof v==="number") return v;
  var f=pyFloat(String(v).replace(/[\s  ]/g,"").split(",").join(".")); return isNaN(f)?undefined:f;
}

function check(type, rows, ext, numericCells){
  var R={type:type, fatal:null, cols:[], miss:[], issues:[], total:rows.length-1, bad:0, warn:0};
  var heads=rows[0].map(function(h){ return h instanceof Date ? txt(h) : String(h==null?"":h); });
  var lines=rows.slice(1);
  var badLines={}, warnLines={};
  function add(lv, line, msg){ R.issues.push({lv:lv,line:line,msg:msg}); if(lv==="e") badLines[line]=1; if(lv==="w") warnLines[line]=1; }
  function cell(r,i){ return i===undefined ? "" : (i<r.length ? r[i] : ""); }

  if(type==="clients"){
    var M=mapHeads(heads,A_CLIENTS); R.cols=M.cols;
    if(M.m["Nom"]===undefined){ R.fatal="Aucune colonne « Nom » reconnue dans la première ligne. DigiGestion refuse tout le fichier."; R.miss=["Nom"]; }
    else{
      var seen={};
      lines.forEach(function(r,k){ var L=k+2;
        /* 1.19 : les cellules au format Nombre sont lues correctement (plus d'échec). */
        var nom=String(cell(r,M.m["Nom"])).trim();
        if(!nom){ add("e",L,"Nom manquant : ligne refusée."); return; }
        var key=nom.normalize("NFC").replace(/\s+/g," ").toLowerCase();
        if(seen[key]) add("e",L,"« "+nom+" » est déjà à la ligne "+seen[key]+" : ligne refusée."); else seen[key]=L;
        ["Solde initial","Instance initiale"].forEach(function(c){ if(M.m[c]===undefined) return; var v=cell(r,M.m[c]); if(isEmpty(v)||typeof v==="number") return;
          var s=String(v).trim().split(" ").join("").split(",").join("."); if(isNaN(pyFloat(s))) add("w",L,"« "+c+" » = « "+v+" » sera lu comme 0. Écrivez par exemple 1200,50."); });
      });
      R.info="Les clients déjà présents dans DigiGestion (même nom) vous seront proposés en « Ignorer » ou « Mettre à jour ».";
    }
  }

  if(type==="echeances"){
    var low=heads.map(function(h){ return String(h).trim().toLowerCase(); });
    var need=[["client","Client"],["datesaisie","DateSaisie"],["montantreg","MontantReg"],["mode reglement","Mode Reglement"],["num","Num"],["dateecheance","DateEcheance"]];
    /* 1.19 : .xls, .xlsx, .csv et .ods acceptés ; dates en texte lues comme dans app/import_echeances.py */
    var dateOk=function(v){ if(v instanceof Date || typeof v==="number") return true; var s=String(v==null?"":v).trim(); if(!s) return false;
      if(!isNaN(pyFloat(s.split(",").join(".")))) return true;
      var ok=function(j,m,a){ j=+j; m=+m; a=+a; if(a<100) a+=a<69?2000:1900; var d=new Date(a,m-1,j); return d.getFullYear()===a && d.getMonth()===m-1 && d.getDate()===j; };
      var x=s.slice(0,10).match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if(x) return ok(x[3],x[2],x[1]);
      if((x=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))||(x=s.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/))||(x=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/))) return ok(x[1],x[2],x[3]);
      if((x=s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/))) return ok(x[3],x[2],x[1]);
      return false; };
    var find=function(m){ for(var i=0;i<low.length;i++) if(low[i].indexOf(m)>=0) return i; return undefined; };
    need.forEach(function(n){ if(find(n[0])===undefined) R.miss.push(n[1]); });
    var idx={client: (low[0] && low[0].indexOf("client")>=0) ? find("client") : 0, date:find("datesaisie"), montant:find("montantreg"), mode:find("mode reglement"), num: find("numero")!==undefined ? find("numero") : find("num"), ech:find("dateecheance"), payeur:find("payeur")};
    var lab={client:"Client",date:"DateSaisie",montant:"MontantReg",mode:"Mode Reglement",num:"Num",ech:"DateEcheance",payeur:"Payeur"};
    R.cols=heads.map(function(h,i){ var t=null; Object.keys(idx).forEach(function(k){ if(idx[k]===i && !t) t=lab[k]; }); return {h:h,t:t}; });
    if(R.miss.length && !R.fatal){ R.fatal="Colonnes introuvables : "+R.miss.join(", ")+". Les titres doivent être écrits comme dans le modèle (sans accent à « Reglement », « DateSaisie » et « DateEcheance » en un seul mot). DigiGestion refuse tout le fichier."; }
    if(!R.miss.length){
      lines.forEach(function(r,k){ var L=k+2;
        var cl=String(cell(r,idx.client)).trim(); if(!cl){ add("e",L,"Client manquant : ligne refusée."); return; }
        var mode=String(cell(r,idx.mode)).trim().toLowerCase();
        if(["cheque","chèque","traite","effet"].indexOf(mode)<0){ add("e",L,"Mode « "+txt(cell(r,idx.mode))+" » inconnu : écrivez Chèque, Cheque, Traite ou Effet. Ligne refusée."); return; }
        var e=cell(r,idx.ech); if(!dateOk(e)){ add("e",L,isEmpty(e) ? "Date d'échéance vide : ligne refusée." : "Échéance « "+e+" » illisible : écrivez une date comme 30/11/2026. Ligne refusée."); return; }
        var d=cell(r,idx.date); if(!dateOk(d)) add("w",L,"DateSaisie « "+txt(d)+" » illisible : le paiement sera créé sans date. Écrivez une date comme 01/09/2026.");
        var m=cell(r,idx.montant); if(typeof m!=="number"){ var f=pyFloat(String(m).trim().split(",").join(".")); if(isEmpty(m)||isNaN(f)) add("w",L,"Montant « "+txt(m)+" » sera lu comme 0. Mettez un nombre (cellule au format Nombre)."); }
        else if(m===0) add("w",L,"Montant à 0.");
      });
      R.info="Chaque client doit déjà exister dans DigiGestion, écrit de la même façon (majuscules, accents, espaces en trop et « M. / Mme » tolérés).";
    }
  }

  if(type==="tarifs"){
    var T=mapHeads(heads,A_TARIFS); R.cols=T.cols;
    if(T.m["Article"]===undefined){ R.fatal="La colonne « Article » est obligatoire. DigiGestion refuse tout le fichier."; R.miss=["Article"]; }
    else lines.forEach(function(r,k){ var L=k+2;
      var art=String(cell(r,T.m["Article"])).trim(); if(!art){ add("e",L,"Article manquant : ligne refusée."); return; }
      var any=false, err=false;
      ["Prix de base","Prix spécial","Prix"].forEach(function(c){ if(err||T.m[c]===undefined) return; var v=cell(r,T.m[c]); if(isEmpty(v)) return;
        var f=tarifNombre(v); if(f===undefined){ add("e",L,"Prix illisible « "+v+" » : ligne refusée."); err=true; return; }
        if(f<=0){ add("e",L,"Prix nul ou négatif « "+txt(v)+" » : ligne refusée."); err=true; return; } any=true; });
      if(!err && !any) add("i",L,"Aucun prix : rien ne change pour « "+art+" ».");
    });
    if(T.m["Client"]!==undefined) R.info="Les clients de la colonne Client doivent déjà exister dans DigiGestion.";
  }

  if(type==="articles"){
    var n2=heads.map(function(h){ return norm(h).replace(/[-_]/g," "); });
    var ai=["article","nom article"].map(function(k){return n2.indexOf(k);}).filter(function(i){return i>=0;})[0];
    var ci=["activite","categorie"].map(function(k){return n2.indexOf(k);}).filter(function(i){return i>=0;})[0];
    var pi=["prix de base","prix base","prix"].map(function(k){return n2.indexOf(k);}).filter(function(i){return i>=0;})[0];
    if(ai!==undefined && ci!==undefined){
      R.cols=heads.map(function(h,i){ return {h:h,t: i===ai?"Article": i===ci?"Activité": i===pi?"Prix de base": null}; });
      lines.forEach(function(r,k){ var L=k+2; var a=String(cell(r,ai)).trim(), c=String(cell(r,ci)).trim();
        if(!a||!c){ add("w",L,"Article ou activité vide : ligne ignorée."); return; }
        if(pi!==undefined){ var v=cell(r,pi); if(!isEmpty(v) && tarifNombre(v)===undefined) add("w",L,"Prix « "+v+" » illisible : l'article est importé sans prix."); } });
    } else {
      R.cols=heads.map(function(h){ return {h:h,t:isEmpty(h)?null:"Activité « "+h+" »"}; });
      R.fatal=null;
      R.issues.push({lv:"w",line:1,msg:"Pas de colonnes « Article » et « Activité » : DigiGestion lit le fichier dans l'ancien format et chaque colonne devient une activité ("+heads.filter(function(h){return !isEmpty(h);}).join(", ")+"). Si ce n'est pas voulu, renommez vos colonnes Article et Activité."});
    }
  }

  if(type==="stock"){
    var S=mapHeads(heads,A_STOCK); R.cols=S.cols;
    ["Article","Dépôt","Quantité"].forEach(function(c){ if(S.m[c]===undefined) R.miss.push(c); });
    if(R.miss.length) R.fatal="Colonnes obligatoires introuvables : "+R.miss.join(", ")+". DigiGestion refuse tout le fichier.";
    else{ var last={};
      lines.forEach(function(r,k){ var L=k+2;
        var a=String(cell(r,S.m["Article"])).trim(), d=String(cell(r,S.m["Dépôt"])).trim();
        if(!a||!d) add("e",L,"Article ou dépôt manquant : ligne refusée.");
        var q=stockNombre(cell(r,S.m["Quantité"]));
        if(q===undefined) add("e",L,"Quantité « "+cell(r,S.m["Quantité"])+" » n'est pas un nombre : ligne refusée.");
        ["Seuil","Prix de revient"].forEach(function(c){ if(S.m[c]===undefined) return; var v=stockNombre(cell(r,S.m[c]));
          if(v===undefined) add("e",L,c+" « "+cell(r,S.m[c])+" » n'est pas un nombre : ligne refusée.");
          else if(c==="Prix de revient" && v!==null && v<0) add("e",L,"Prix de revient négatif : ligne refusée."); });
        if(S.m["Unité"]!==undefined){ var u=String(cell(r,S.m["Unité"])).trim(); if(u && u!=="Mètre" && u!=="Quantité") add("w",L,"Unité « "+u+" » : écrivez exactement « Mètre » ou « Quantité », sinon elle s'affichera mal."); }
        if(q===null && a && d) add("i",L,"Quantité vide : stock inchangé pour « "+a+" » ("+d+").");
        if(a&&d&&typeof q==="number"){ var key=(a+"|"+d).toLowerCase(); if(last[key]) add("i",last[key],"Remplacée par la ligne "+L+" (même article, même dépôt)."); last[key]=L; }
      });
      R.info="La quantité remplace le stock actuel (ce n'est pas un ajout). Les articles et dépôts manquants seront créés.";
    }
  }

  R.bad=Object.keys(badLines).length; R.warn=Object.keys(warnLines).filter(function(l){return !badLines[l];}).length;
  return R;
}

function render(R, fileName, sheet){
  var o=$("#vOut"), h="";
  h+='<div class="v-sum"><span class="pill">'+esc(fileName)+(sheet?' · feuille « '+esc(sheet)+' »':'')+'</span><span class="pill">Import : <b>'+NAMES[R.type]+'</b></span>';
  if(!R.fatal){ var ok=Math.max(0,R.total-R.bad); h+='<span class="pill ok">'+ok+' ligne'+(ok>1?'s':'')+' acceptée'+(ok>1?'s':'')+'</span>'; if(R.bad) h+='<span class="pill ko">'+R.bad+' refusée'+(R.bad>1?'s':'')+'</span>'; if(R.warn) h+='<span class="pill wa">'+R.warn+' à vérifier</span>'; }
  h+='</div>';
  if(R.fatal) h+='<div class="v-fatal"><b>Fichier refusé.</b> '+esc(R.fatal)+'</div>';
  h+='<div class="v-h">Colonnes de votre fichier</div><div class="v-cols">';
  R.cols.forEach(function(c){ if(isEmpty(c.h)) return; h+= c.t ? '<span class="ok"><i>✓</i> '+esc(c.h)+(norm(c.h)!==norm(c.t)?' → '+esc(c.t):'')+'</span>' : '<span class="no" title="Colonne ignorée">'+esc(c.h)+'</span>'; });
  R.miss.forEach(function(m){ h+='<span class="miss">manque : '+esc(m)+'</span>'; });
  h+='</div>';
  if(R.issues.length){
    h+='<div class="v-h">Détail ligne par ligne</div><div class="v-issues">';
    R.issues.sort(function(a,b){return a.line-b.line;}).slice(0,300).forEach(function(x){ h+='<div class="'+x.lv+'"><span class="l">Ligne '+x.line+'</span><span class="k">'+({e:"Refusée",w:"À vérifier",i:"Info"})[x.lv]+'</span><span>'+esc(x.msg)+'</span></div>'; });
    h+='</div>';
  } else if(!R.fatal) h+='<div class="v-h">Résultat</div><p style="color:var(--ok);font-weight:600">Aucun problème trouvé : ce fichier peut être importé tel quel.</p>';
  if(R.info && !R.fatal) h+='<p style="margin-top:12px;font-size:14px;color:var(--ink-3)">'+esc(R.info)+'</p>';
  o.innerHTML=h;
}

function analyse(rows, ext, name, numericCells, sheet){
  rows=rows.filter(function(r){ return r.some(function(c){ return !isEmpty(c instanceof Date ? "d" : c); }); });
  if(!rows.length){ $("#vOut").innerHTML='<div class="v-fatal"><b>Fichier vide.</b> Aucune ligne trouvée.</div>'; return; }
  var t=$("#vType").value;
  if(t==="auto"){ t=detect(rows[0]);
    if(t==="clients" && !Object.keys(mapHeads(rows[0].map(String),A_CLIENTS).m).length){
      $("#vOut").innerHTML='<div class="v-fatal"><b>Type de fichier non reconnu.</b> Aucune colonne connue dans la première ligne ('+esc(rows[0].filter(function(h){return !isEmpty(h);}).join(", "))+'). Choisissez le type d\'import dans la liste à droite, puis redéposez le fichier : le détail des colonnes manquantes s\'affichera.</div>'; return; } }
  render(check(t, rows, ext, numericCells), name, sheet);
}

function readFile(f){
  var ext=(f.name.match(/\.[^.]+$/)||[""])[0].toLowerCase();
  if([".csv",".tsv",".txt"].indexOf(ext)>=0){
    var r=new FileReader();
    r.onload=function(){ var t=new TextDecoder("utf-8").decode(r.result); if(t.indexOf("\uFFFD")>=0){ try{ t=new TextDecoder("windows-1252").decode(r.result); }catch(e){} } t=t.replace(/^﻿/,"");
      analyse(parseCSV(t,ext), ext, f.name, false); };
    r.readAsArrayBuffer(f); return;
  }
  if([".xlsx",".xlsm",".xls",".ods"].indexOf(ext)<0){ $("#vOut").innerHTML='<div class="v-fatal"><b>Format non reconnu ('+esc(ext||"sans extension")+').</b> Formats lus par DigiGestion : .xlsx, .xlsm, .xls, .ods, .csv, .tsv, .txt.</div>'; return; }
  $("#vOut").innerHTML='<div class="empty">Lecture du fichier…</div>';
  loadXLSX(function(err){
    if(err){ $("#vOut").innerHTML='<div class="v-fatal">Impossible de charger le lecteur Excel. Vérifiez votre connexion, ou enregistrez le fichier en CSV pour le vérifier.</div>'; return; }
    var r=new FileReader();
    r.onload=function(){
      try{
        var wb=XLSX.read(new Uint8Array(r.result),{type:"array",cellDates:true});
        var pick=wb.SheetNames[0];
        var toRows=function(n){ return XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:""}); };
        var t=$("#vType").value;
        if((ext===".xlsx"||ext===".xlsm") && (t==="stock"||t==="auto")){
          var cands=wb.SheetNames.filter(function(n){ var rows=toRows(n).filter(function(x){return x.some(function(c){return !isEmpty(c);});}); if(!rows.length) return false; var m=mapHeads(rows[0],A_STOCK).m; return m["Article"]!==undefined&&m["Dépôt"]!==undefined&&m["Quantité"]!==undefined; });
          if(cands.length){ cands.sort(function(a,b){ var s=function(n){ return /stock|inventaire/.test(norm(n))?0:1; }; return s(a)-s(b); }); pick=cands[0]; }
        }
        analyse(toRows(pick), ext, f.name, ext!==".ods", wb.SheetNames.length>1?pick:null);
      }catch(e){ $("#vOut").innerHTML='<div class="v-fatal"><b>Fichier illisible.</b> '+esc(e.message||e)+'</div>'; }
    };
    r.readAsArrayBuffer(f);
  });
}

var inp=$("#vFile"), drop=$("#vDrop");
if(inp){
  inp.addEventListener("change", function(){ if(inp.files[0]) readFile(inp.files[0]); inp.value=""; });
  ["dragenter","dragover"].forEach(function(ev){ drop.addEventListener(ev,function(e){ e.preventDefault(); drop.classList.add("over"); }); });
  ["dragleave","drop"].forEach(function(ev){ drop.addEventListener(ev,function(e){ e.preventDefault(); drop.classList.remove("over"); }); });
  drop.addEventListener("drop", function(e){ var f=e.dataTransfer && e.dataTransfer.files[0]; if(f) readFile(f); });
  $("#vDemo").addEventListener("click", function(){
    $("#vType").value="auto";
    var demo="Nom;Ville;Commercial;Téléphone;Solde initial;Instance initiale;Remarque\nBoutique El Amal;Casablanca;Youssef;0612345678;4800;4800;client fidèle\n;Fès;Karim;;1200;;\nAtelier Bennani;Fès;Karim;0661223344;1.200,50;8000;\nboutique el amal;Rabat;;;;;\nTextiles Nour;Tanger;;;12 000;3500 DH;";
    analyse(parseCSV(demo,".csv"), ".csv", "exemple_clients.csv", false);
  });
}
})();
