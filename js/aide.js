/* Fabriqué par outils/generer_site.py, ne pas modifier. 2be71e77bcc0 */
/* Base de connaissances DigiGestion 1.35.0 : sert à l'onglet Astuces ET à l'assistant.
   id, cat, t (titre), k (mots-clés), a (réponse), s (étapes), p (où), img (capture), n (bon à savoir),
   q / ic / b : carte ludique (question courte, icône, 3 étapes courtes). */
window.DIGI_KB = [
{id:"as-langue",
 cat:"Confort & affichage",
 t:"Mettre DigiGestion en anglais ou en arabe",
 k:"langue langues arabe anglais francais english arabic traduire traduction العربية droite gauche facture arabe facture anglais",
 a:"Depuis la 1.33, DigiGestion existe en français, en anglais et en arabe. En arabe, les écrans se lisent de droite à gauche. La langue est propre à chaque ordinateur : deux postes reliés peuvent travailler chacun dans la leur, sur les mêmes données.",
 s:["Outils › « Paramètres… » › onglet « Affichage ».","« Langue du logiciel » : Français, English ou العربية, puis « Enregistrer ».","Fermez DigiGestion et rouvrez-le.","« Langue des documents imprimés » : à changer seulement si vos factures doivent être dans une autre langue que vos écrans."],
 p:"Outils › Paramètres › Affichage › Langue du logiciel",
 n:"Restent en français : le guide (F1), les colonnes des fichiers d'import et l'export comptable. Les noms de vos clients, articles et dépôts ne sont pas traduits.",
 q:"Votre magasinier préfère l'arabe ?",
 ic:"i-list",
 b:["Paramètres › Affichage","Choisissez la langue","Fermez et rouvrez"]},
{id:"as-fiche-fournisseur",
 cat:"Fournisseurs",
 t:"Voir ce que je dois à un fournisseur",
 k:"fournisseur fiche solde du dois dette releve compte articles achetes prix moyen dernier prix",
 a:"La fiche fournisseur montre le solde dû aujourd'hui et le résumé de la période sur une ligne. Dessous, vous passez du relevé de compte aux articles achetés.",
 s:["DigiStock › « Fournisseurs » › onglet « Fiche fournisseur ».","Choisissez le fournisseur en haut.","« Relevé de compte » : achats et règlements avec le solde à chaque ligne. « Articles achetés » : quantité, prix moyen et dernier prix."],
 p:"DigiStock › Fournisseurs › Fiche fournisseur",
 n:"« Plus » regroupe les autres actions : modifier le fournisseur, imprimer le relevé…",
 q:"Combien devez-vous à ce fournisseur ?",
 ic:"i-users",
 b:["Fournisseurs › Fiche fournisseur","Le solde dû est en haut","Relevé ou articles achetés"]},
{id:"as-unites",
 cat:"Stock & articles",
 t:"Vendre à la pièce, au set, au kilo, au litre… : l'unité de chaque article",
 k:"unite unites kilo kilos kg gramme litre litres set lot paire douzaine carton boite paquet palette sac rouleau metre carre tonne poids piece vendre au kilo mesure",
 a:"Depuis la 1.32, chaque article a son unité : pièce, set, paire, lot, douzaine, kilo, gramme, tonne, litre, mètre, m², paquet, boîte, carton, palette, sac, rouleau… Il y en a 37, et vous pouvez écrire la vôtre.",
 s:["Menu de gauche › « Articles » › « Nouvel article… » ou « Modifier… ».","Case « Unité » : choisissez dans la liste, ou tapez quelques lettres (« kg »).","Elle n'existe pas ? Tapez-la : elle est gardée et proposée ensuite."],
 p:"Articles › Modifier… › Unité",
 n:"Le BL, la facture et le devis affichent l'unité et un total par unité. Changer l'unité d'un article déjà utilisé ne convertit pas ses quantités. Un article vendu à la fois à la pièce et au set se crée en deux articles.",
 q:"Vous vendez au kilo ou au set ?",
 ic:"i-box",
 b:["Ouvrez la fiche de l'article","Choisissez ou tapez l'unité","Elle s'affiche sur vos documents"]},
{id:"as-defectueux",
 cat:"Stock & articles",
 t:"Mettre à part les pièces défectueuses, cassées ou abîmées",
 k:"defectueux defectueuse defectueuses casse cassee cassees abime abimee piece pieces endommage defaut reparer jeter rebut depot casse quantite",
 a:"Depuis la 1.32, chaque article a une quantité défectueuse à côté de sa quantité en bon état, dans le même dépôt : par exemple 17 en bon état et 3 défectueuses. Plus besoin d'un dépôt à part.",
 s:["DigiStock › Stock : choisissez la ligne de l'article.","« Pièces défectueuses… » : mettre de côté des pièces abîmées, ajouter des pièces déjà cassées, remettre en vente (réparées) ou sortir (jetées, rendues au fournisseur, vendues en l'état).","Tapez la quantité et la raison, puis « Enregistrer »."],
 p:"DigiStock › Stock › Pièces défectueuses…",
 n:"Elles ne comptent ni dans le stock à vendre, ni dans la valeur de l'inventaire (affichées à part). Vous aviez créé un dépôt « cassé » ? Outils › Gérer les dépôts… › choisissez-le › « Dépôt de pièces cassées… » : tout passe en défectueux dans le vrai dépôt.",
 q:"Des pièces cassées en magasin ?",
 ic:"i-box",
 b:["DigiStock › Stock","« Pièces défectueuses… »","Comptées à part, même dépôt"]},
{id:"as-demonstration",
 cat:"Confort & affichage",
 t:"Essayer DigiGestion avec des données d'exemple, sans licence",
 k:"apprendre visite guidee tutoriel comment utiliser prise en main formation demonstration demo essayer essai tester test sans licence donnees exemple fictif decouvrir entreprise fictive montrer",
 a:"Depuis la 1.30, le bouton « Essayer avec des données d'exemple » de la fenêtre de licence ouvre une entreprise fictive déjà remplie : clients, BL, chèques, impayés, stock, fournisseurs et devis. Pas de licence, pas de compte à créer.",
 s:["Téléchargez et installez DigiGestion.","Au premier lancement, cliquez « Essayer avec des données d'exemple ».","« Que voulez-vous apprendre ? » : choisissez une visite guidée (bons de livraison, chèques, clients, prix, stock, devis). Elle montre où cliquer et se rejoue autant de fois que vous voulez.","Ou explorez librement avec DigiClient ou DigiStock : créer un BL, encaisser un chèque, supprimer…","Fermez : tout est effacé."],
 p:"Fenêtre de licence, menu Démarrer › DigiGestion - Démonstration, ou Aide › Ouvrir la démonstration…",
 n:"Vos vraies données ne sont jamais touchées : la démonstration s'ouvre à part, même à côté de votre DigiGestion. Elle ne permet pas de sauvegarder ailleurs, de restaurer, de relier un autre poste ni de scanner.",
 q:"Envie de voir avant ?",
 ic:"i-bulb",
 b:["Installez DigiGestion","« Essayer avec des données d'exemple »","Tout s'efface à la fermeture"]},
{id:"as-reprise-donnees",
 cat:"Clients & soldes",
 t:"Reprendre les données d'un autre logiciel ou de son fichier Excel",
 k:"reprendre reprise donnees autre logiciel ancien logiciel migration migrer transferer importer export fichier excel csv colonnes solde clients articles tarifs cheques stock debit credit",
 a:"Depuis la 1.30, Fichier › Importer › « Reprendre les données d'un autre logiciel… » lit votre fichier sans que vous ayez à le modifier : DigiGestion trouve la ligne des titres, propose quelle colonne va où et montre un aperçu. Clients et soldes, articles et prix, prix spéciaux, chèques et effets, stock de départ.",
 s:["Exportez vos données de l'ancien logiciel en Excel ou CSV, ou prenez votre fichier Excel.","Fichier › Importer › « Reprendre les données d'un autre logiciel… », puis « Choisir mon fichier… ».","Vérifiez les colonnes proposées et l'aperçu ; corrigez dans les listes si besoin.","« Vérifier et importer… » : les doublons sont signalés et une sauvegarde est faite avant.","Recommencez dans l'ordre : clients, articles, prix spéciaux, chèques, stock."],
 p:"DigiClient › Fichier › Importer",
 n:"Ce qui est illisible est laissé vide et signalé avec son numéro de ligne. Attention aux chèques : le solde de départ d'un client doit être celui d'avant les chèques repris, sinon ils sont déduits deux fois.",
 q:"Vous changez de logiciel ?",
 ic:"i-import",
 b:["Choisissez votre fichier, tel quel","Vérifiez les colonnes proposées","Importez"]},
{id:"as-nouvelle-annee",
 cat:"Clients & soldes",
 t:"Passer à la nouvelle année (2027)",
 k:"nouvelle annee 2027 2026 passage changement annee janvier report solde impayes cheques attente ancienne annee annee de travail",
 a:"Rien à faire : au 1er janvier, chaque fiche client repart d'une ligne « Report au 01/01 » avec le solde et l'instance. Depuis la 1.30, une phrase sous le report rappelle ce qui reste à suivre d'avant (impayés, chèques et effets en attente).",
 s:["Ouvrez la fiche d'un client : la ligne de report est en haut.","Cliquez « voir les lignes » pour afficher les impayés et chèques de l'année d'avant.","Pour revoir 2026 en entier : choisissez 2026 dans « Année de travail », en bas à gauche."],
 p:"DigiClient › Fiche client",
 n:"Rien n'est effacé : l'année de travail est un filtre. L'échéancier garde tous les chèques en attente, quelle que soit leur année, et les BL repartent à 2700001.",
 q:"Et au 1er janvier ?",
 ic:"i-refresh",
 b:["La fiche repart du report","Les impayés de 2026 sont rappelés","2026 reste consultable"]},
{id:"as-consultation-telephone",
 cat:"Clients & soldes",
 t:"Consulter ses clients et ses statistiques sur le téléphone",
 k:"consultation telephone iphone mobile voir fiche client solde impayes tableau de bord accueil operations du jour distance hors bureau lecture seule digi scan statistiques stock qui dort clients inactifs ne commandent plus marge ventes",
 a:"L'application DigiGestion du téléphone (avant : Digi Scan) montre le résumé (CA du mois, solde total dû, impayés, échéances), les statistiques depuis la 1.35 (clients qui ne commandent plus, stock qui dort, clients à risque, ventes par mois, marge par article), la fiche de chaque client (solde, instance, total impayé, opérations de l'année) et les opérations d'un jour, tous clients. Lecture seule : rien ne se modifie depuis le téléphone.",
 s:["Ouvrez « DigiGestion » sur le téléphone (le même que pour le scan).","Résumé, Clients ou Opérations en bas.","Dans Résumé, « Statistiques » en haut ; dans Clients, cherchez un nom puis touchez-le pour sa fiche.","Touchez une opération pour voir son détail (n° BL, remise, notes…)."],
 p:"Téléphone › DigiGestion › Résumé",
 n:"Pas de serveur : le PC envoie une copie au téléphone à chaque ouverture de la page (et toutes les 10 minutes, bouton « Actualiser » pour la redemander). Le téléphone garde la dernière copie : elle se consulte même PC éteint. Pour couper : Outils › Scan par téléphone… › « Consultation sur le téléphone ». Réservé à l'administrateur.",
 q:"Voir un client loin du bureau ?",
 ic:"i-bulb",
 b:["DigiGestion sur le téléphone","« Résumé », puis « Statistiques »","Stock qui dort, clients à relancer"]},
{id:"as-achat-nouvel-article",
 cat:"Fournisseurs",
 t:"Acheter un article qui n'existe pas encore",
 k:"acheter nouvel article achat fournisseur creer article inexistant nouveau produit depot quantite activite correspondance facture",
 a:"Depuis la 1.28, dans DigiStock › Fournisseurs › Achats, le bouton « Acheter un nouvel article… » crée l'article et enregistre l'achat dans une seule fenêtre. L'article est créé partout (DigiClient et DigiStock) : il est tout de suite utilisable dans les BL, les tarifs et le stock.",
 s:["L'achat : fournisseur, date, référence.","L'article : nom, activité (elle se cochera toute seule dans les livraisons), unité, prix d'achat (devient aussi le prix de revient), prix de vente, seuil de réappro, code-barres.","La quantité achetée dans chaque dépôt ou magasin (coché avec 0 = présent sans quantité). « Nouveau dépôt… » si besoin.","Le règlement du jour, si vous voulez.","Dans « Achat de plusieurs articles (facture)… », le bouton « Nouvel article… » fait la même chose et ajoute une ligne par dépôt à la facture."],
 p:"DigiStock › Fournisseurs › Achats › Acheter un nouvel article…",
 n:"Le stock monte une seule fois (par l'achat). Un nouveau fournisseur se crée dans l'onglet Fournisseurs › « Nouveau fournisseur… ».",
 q:"Un article jamais acheté ?",
 ic:"i-cart",
 b:["Fournisseurs › Achats","« Acheter un nouvel article… »","Fiche + quantité par dépôt, et c'est enregistré"]},
{id:"as-entree-cheque",
 cat:"Paiements & chèques",
 t:"Retrouver un chèque déjà saisi : numéro puis Entrée",
 k:"entree touche cheque effet numero deja saisi remplir automatiquement montant echeance nouvelle operation encaissement impaye",
 a:"Depuis la 1.28, dans « Nouvelle opération », tapez le numéro d'un chèque ou d'un effet déjà enregistré pour ce client, puis Entrée : le montant, le mode et l'échéance se remplissent tout seuls et le curseur passe à la case suivante.",
 s:["Fiche client › Nouvelle opération (Encaissement, Impayé…).","Tapez le n° du chèque / effet, puis Entrée.","Vérifiez, puis « Enregistrer »."],
 p:"Fiche client › Nouvelle opération",
 n:"Entrée n'enregistre pas l'opération : c'est toujours le bouton « Enregistrer ».",
 q:"Retaper le montant d'un chèque ?",
 ic:"i-bolt",
 b:["Nouvelle opération","N° du chèque puis Entrée","Tout est rempli"]},
{id:"as-veille",
 cat:"Confort & affichage",
 t:"Affichage trop petit après la mise en veille",
 k:"veille dezoome dezoom petit zoom ecran rallumer reveil affichage mal affiche trop petit",
 a:"Depuis la 1.28, Windows prévient DigiGestion quand l'ordinateur se réveille ou que l'écran se rallume : la fenêtre se recale toute seule en quelques secondes (bonne taille, bon zoom, textes recalculés).",
 s:["Attendez quelques secondes après le réveil.","Si l'affichage reste mal calé : F11 deux fois."],
 p:"Automatique",
 n:"Chaque correction est notée dans C:\\ProgramData\\Digi\\digi_trace.log, utile à l'assistance si le problème revenait.",
 q:"Tout est petit après la veille ?",
 ic:"i-refresh",
 b:["Rallumez l'écran","Attendez quelques secondes","Sinon F11 deux fois"]},
{id:"as-menus-onglets",
 cat:"Confort & affichage",
 t:"Où sont les menus Fichier et Outils ? (fenêtre à onglets)",
 k:"menu menus fichier outils onglets fenetre ranger rangement trouver ou est bouton importer exporter sauvegarde parametres reseau comptes donnees",
 a:"Depuis la 1.27, un clic sur « Fichier » ou « Outils » (en haut) ouvre une fenêtre à onglets, comme Paramètres. Chaque bouton a une phrase qui explique ce qu'il fait. Toutes les actions d'avant sont là, avec les mêmes droits et les mêmes raccourcis (Ctrl+S, Ctrl+E, Ctrl+R, Ctrl+Q).",
 s:["DigiClient › Fichier : Sauvegarde · Importer (clients, échéances, tarifs, articles/activités) · Exporter (tableau vers Excel, toutes les données, export comptable), et Retour à l'accueil / Quitter.","DigiClient › Outils : Données · Articles · Réseau et comptes · Comptabilité · Scan, et le bouton « Paramètres… ».","DigiStock › Fichier : Sauvegarde · Importer (stock initial) · Exporter. DigiStock › Outils : Articles · Dépôts et pertes · Réseau et comptes, et « Paramètres… »."],
 p:"En haut de DigiClient ou DigiStock › Fichier / Outils",
 n:"Un bouton grisé n'est pas permis au compte connecté. Rien ne change dans les données.",
 q:"Où est passé un menu ?",
 ic:"i-list",
 b:["Cliquez « Fichier » ou « Outils » en haut","Choisissez l'onglet (Sauvegarde, Importer…)","Cliquez le bouton : sa phrase dit ce qu'il fait"]},
{id:"as-guide",
 cat:"Confort & affichage",
 t:"Le guide complet de DigiGestion (touche F1)",
 k:"guide aide mode emploi manuel notice explication f1 apprendre comprendre comment utiliser documentation tutoriel",
 a:"Aide › « Guide de DigiGestion… » (ou la touche F1) explique tout le logiciel : chaque page, chaque bouton, les notions (solde, instance, types d'opération, année de travail), « Comment faire… » et les problèmes fréquents.",
 s:["Appuyez sur F1 (ou Aide › « Guide de DigiGestion… »).","Choisissez une rubrique à gauche, ou tapez un mot dans la recherche (Ctrl+F) : il est surligné.","« Copier tout le guide » met tout le texte dans le presse-papiers."],
 p:"DigiClient ou DigiStock › Aide › Guide de DigiGestion",
 n:"Le guide s'ouvre sur DigiClient ou DigiStock selon d'où vous venez. Un assistant qui prend le contrôle de l'ordinateur peut l'ouvrir pour connaître tout le logiciel.",
 q:"Un mode d'emploi complet ?",
 ic:"i-bulb",
 b:["Touche F1","Une rubrique, ou une recherche","Tout est expliqué, bouton par bouton"]},
{id:"as-statut-impaye",
 cat:"Paiements & chèques",
 t:"Savoir si un impayé est réglé (colonne Statut)",
 k:"impaye regle reste payer acompte statut colonne total impaye effet cheque solde partiel",
 a:"Dans la fiche client, chaque ligne « Impayé » dit où elle en est : « ✓ Réglé » (payé en entier), « Reste 15 000,00 DH » (acompte reçu), « ⚠ Réglé sans paiement » (marqué réglé avant la 1.26.2 sans l'argent reçu), ou vide (rien reçu).",
 s:["Ouvrez la fiche du client.","Regardez la colonne Statut des lignes « Impayé ».","Pour un acompte ou un règlement : choisissez la ligne › « Chèque impayé ▾ » › « Marquer réglé… »."],
 p:"DigiClient › Fiche client › colonne Statut",
 n:"« Total impayé » compte seulement ce qu'il reste à payer."},
{id:"as-export-comptable",
 cat:"Comptabilité",
 t:"Envoyer les chiffres du mois au comptable (export comptable)",
 k:"comptable comptabilite compta export comptable exporter mois fichier excel cgnc plan comptable marocain journal ecritures ventes achats tva declaration bilan fiduciaire expert comptable envoyer donner chiffres compatible",
 a:"Outils › « Export comptable du mois… » crée un fichier Excel au plan comptable marocain, avec une ligne par écriture : date, journal, n° de pièce, compte, client ou fournisseur, ICE, libellé, débit, crédit. C'est le même format pour tous les comptables : il le lit tel quel ou l'importe dans son logiciel.",
 s:["Une seule fois : activez le mode comptable (Outils › « Mode comptable… », administrateur).","Chaque mois : Outils › « Export comptable du mois… ». Le mois dernier est proposé ; changez le mois ou l'année si besoin.","« Créer le fichier… », choisissez où l'enregistrer, puis « Ouvrir le fichier ».","Envoyez le fichier à votre comptable (e-mail, WhatsApp, clé USB)."],
 p:"DigiClient › Outils › Export comptable du mois",
 img:"doc_export_comptable",
 n:"5 onglets : Récap, Ventes, Encaissements, Achats et fournisseurs, Stock fin de mois. Chaque onglet finit par « Équilibré (Débit = Crédit) ? OUI ». Le Récap signale aussi les clients facturés sans ICE. Rien ne change dans vos soldes ni vos stocks : c'est une copie pour le comptable.",
 q:"Envoyer le mois au comptable ?",
 ic:"i-excel",
 b:["Outils › « Export comptable du mois… »","Choisissez le mois","Envoyez le fichier Excel au comptable"]},
{id:"as-mode-comptable",
 cat:"Comptabilité",
 t:"Activer le mode comptable",
 k:"mode comptable activer desactiver comptabilite compta numerotation factures verrouiller numero bl suite sans trou doublon reglage parametre",
 a:"Le mode comptable est pour les entreprises qui donnent leurs chiffres à un comptable. Activé, DigiGestion donne lui-même le numéro de chaque BL (= numéro de facture) et on ne peut plus le modifier, un BL s'annule au lieu de se supprimer, et l'export comptable du mois devient disponible.",
 s:["Outils › « Mode comptable… » (compte administrateur).","Cochez « Activer le mode comptable sur ce poste ».","Renseignez l'ICE et l'IF de votre entreprise ; vérifiez le « Prochain numéro de BL ».","« Enregistrer ». Faites de même sur chaque poste qui fait des BL."],
 p:"DigiClient › Outils › Mode comptable",
 img:"dlg_mode_comptable",
 n:"Désactivé par défaut : sans comptable, DigiGestion marche exactement comme avant (BL modifiables et supprimables). Le réglage se fait poste par poste. On peut le désactiver à tout moment.",
 q:"Activer le mode comptable ?",
 ic:"i-lock",
 b:["Outils › « Mode comptable… »","Cochez « Activer le mode comptable »","ICE de l'entreprise, puis « Enregistrer »"]},
{id:"as-ice",
 cat:"Comptabilité",
 t:"Mettre l'ICE et l'IF d'un client ou d'un fournisseur",
 k:"ice if identifiant commun entreprise identifiant fiscal numero ice client fournisseur facture rc patente 15 chiffres",
 a:"Chaque fiche client a maintenant deux cases « ICE » et « IF (identifiant fiscal) ». L'ICE s'imprime sur la facture (« ICE : 0012… ») et part dans l'export comptable. Les fiches fournisseurs de DigiStock ont les mêmes cases.",
 s:["Client : Clients › double-clic sur le client (ou « Modifier ») › cases « ICE » et « IF ».","Fournisseur : DigiStock › Fournisseurs › « Modifier… » › « ICE » et « IF ».","Votre propre entreprise : Outils › « Mode comptable… » › « ICE de l'entreprise » et « IF de l'entreprise »."],
 p:"DigiClient › Clients › Modifier le client",
 img:"dc_clients",
 n:"Les deux cases sont facultatives. Le Récap de l'export comptable liste les clients facturés dans le mois sans ICE, pour les compléter. Les ICE se synchronisent entre les postes.",
 q:"Mettre l'ICE d'un client ?",
 ic:"i-users",
 b:["Clients › modifier le client","Cases « ICE » et « IF »","Imprimé sur la facture"]},
{id:"as-numero-facture",
 cat:"Comptabilité",
 t:"Numéros de factures : continuer la suite que j'avais avant DigiGestion",
 k:"numero facture numerotation suite continuer derniere facture premier numero prochain numero commencer a partir de bl ancien logiciel nouveau client changer numero depart",
 a:"Dans DigiGestion, le numéro de facture est le numéro du BL : automatique (année + compteur, 2600001, 2600002…), sans doublon. Si vous aviez déjà des factures avant DigiGestion, indiquez le numéro qui suit votre dernière facture : DigiGestion continue ensuite tout seul.",
 s:["Outils › « Mode comptable… ».","« Prochain numéro de BL » : tapez le numéro qui suit votre dernière facture, par exemple 2600351.","« Enregistrer » : le prochain BL prendra ce numéro, puis 2600352, etc."],
 p:"DigiClient › Outils › Mode comptable › Prochain numéro de BL",
 img:"dlg_mode_comptable",
 n:"Le numéro commence toujours par l'année sur 2 chiffres (26 pour 2026), suivie de 5 chiffres. On ne peut jamais revenir en arrière (sinon deux factures auraient le même numéro). Le compteur repart à 00001 chaque 1er janvier.",
 q:"Continuer ma suite de factures ?",
 ic:"i-list",
 b:["Outils › « Mode comptable… »","« Prochain numéro de BL » : ex. 2600351","DigiGestion continue tout seul"]},
{id:"as-compta-bl-bloque",
 cat:"Comptabilité",
 t:"Mode comptable : je ne peux plus supprimer un BL ni changer son numéro",
 k:"supprimer bl impossible refuse bloque numero bl grise modifier numero mode comptable erreur bl supprimer client facture trou suite",
 a:"C'est voulu : en mode comptable, la suite des numéros de factures doit rester complète, sans trou ni doublon. Le numéro est donné par DigiGestion et ne se modifie pas. Un BL ne se supprime pas : on l'annule, il garde son numéro avec la mention « annulé ».",
 s:["Erreur sur une ligne : fiche du client › cliquez sur le BL › « Bon de livraison ▾ » › « Modifier le BL » (on peut retirer une ligne, changer une quantité ou un prix).","Tout le BL est faux ou le client se désiste : « Bon de livraison ▾ » › « Annuler ce BL », puis refaites un BL (il prendra le numéro suivant).","Un client qui a des BL ne se supprime pas non plus : utilisez « Archiver »."],
 p:"DigiClient › Fiche client › Bon de livraison ▾",
 img:"dc_fiche",
 n:"Dans l'export comptable, un BL annulé apparaît en gris avec 0 : le comptable voit la suite complète. Un BL scanné prend aussi le numéro de DigiGestion (pas celui écrit sur le papier). Pas de comptable ? Désactivez le mode comptable : tout redevient modifiable.",
 q:"BL impossible à supprimer ?",
 ic:"i-ban",
 b:["C'est le mode comptable","Erreur : « Modifier le BL »","Tout faux : « Annuler ce BL »"]},
{id:"as-compta-lire",
 cat:"Comptabilité",
 t:"Comprendre le fichier de l'export comptable",
 k:"comprendre lire fichier export comptable debit credit journal vt bq ca ac onglet recap ventes encaissements achats stock equilibre compte 3421 7111 4455 3425 5141 5161 6111 3455 4411 4415 7119 ecriture",
 a:"Une ligne = une écriture comptable. Journaux : VT (ventes), BQ (banque), CA (caisse), AC (achats). Chaque facture (BL) fait 3 lignes : client 3421 au débit en TTC, ventes 7111 au crédit en HT, TVA facturée 4455 au crédit.",
 s:["Ventes : les factures (= BL), les bons de retour et avoirs en sens inverse, les BL annulés en gris à 0.","Encaissements : chèque ou effet reçu (3425), encaissé (banque 5141), revenu impayé (retour au client 3421) ; espèces en caisse 5161, virements et versements en banque.","Achats et fournisseurs : achats de DigiStock (6111 en HT, TVA récupérable 3455, fournisseur 4411) et paiements aux fournisseurs (effet remis : 4415, puis banque quand il est débité).","Stock fin de mois : quantité de tous les dépôts × prix de revient de chaque article.","Récap : les totaux du mois, la TVA du mois (collectée − récupérable) et des remarques à vérifier."],
 p:"Fichier « Export comptable AAAA-MM … .xlsx »",
 img:"doc_export_comptable",
 n:"Les prix de vente de DigiGestion sont TTC : le HT et la TVA sont calculés comme sur la facture imprimée, au centime près. Les paiements en espèces ou virement encore « En attente » ne sont pas comptés (signalés dans le Récap). La TVA du mois est indicative : c'est le comptable qui fait la déclaration.",
 q:"Lire l'export comptable ?",
 ic:"i-file",
 b:["Une ligne = une écriture","VT ventes, BQ banque, CA caisse, AC achats","Chaque onglet : Équilibré ? OUI"]},
{id:"as-compta-comptes",
 cat:"Comptabilité",
 t:"Changer les numéros de comptes de l'export (compte par client, demande du comptable)",
 k:"changer numero compte comptes plan comptable compte client par client 34211 compte banque autre banque compte caisse personnaliser comptable demande comptes par defaut",
 a:"Les comptes de l'export suivent le plan comptable marocain (3421 clients, 7111 ventes, 4455 TVA, 5141 banque…). Si votre comptable utilise d'autres numéros, changez-les une fois : tous les exports suivants les utilisent.",
 s:["Outils › « Mode comptable… » › « Numéros de comptes ».","Tapez le numéro voulu à côté de chaque compte (chiffres seulement).","« Enregistrer ». « Remettre les comptes par défaut » revient au plan comptable marocain."],
 p:"DigiClient › Outils › Mode comptable › Numéros de comptes",
 img:"dlg_mode_comptable",
 n:"Comptes réglables : clients, chèques et effets à recevoir, ventes, rabais et remises, TVA facturée, banque, caisse, achats, TVA récupérable, fournisseurs, effets à payer. Un compte par client n'est pas prévu : le nom et l'ICE du client sont sur chaque ligne, le comptable peut s'en servir pour son lettrage.",
 q:"Changer les comptes de l'export ?",
 ic:"i-tag",
 b:["Outils › « Mode comptable… »","Numéros de comptes : tapez les vôtres","« Enregistrer »"]},
{id:"as-compta-achats",
 cat:"Comptabilité",
 t:"Achats fournisseurs : prix HT ou TTC, TVA récupérable",
 k:"achat achats fournisseur ht ttc tva recuperable taux tva achat 20 14 10 7 prix d achat hors taxe toutes taxes export comptable digistock",
 a:"Dans DigiStock, un achat a un seul prix. Pour l'export comptable, DigiGestion considère par défaut que ce prix est TTC avec 20 % de TVA, et sépare tout seul le HT et la TVA récupérable. Si vous saisissez vos prix d'achat hors taxe, ou avec un autre taux, changez-le une fois.",
 s:["Outils › « Mode comptable… » › « Achats fournisseurs (DigiStock) ».","« Les prix d'achat saisis sont » : TTC (TVA comprise) ou HT (hors taxe).","« TVA sur les achats » : 20 %, 14 %, 10 %, 7 %…, puis « Enregistrer »."],
 p:"DigiClient › Outils › Mode comptable › Achats fournisseurs",
 img:"dlg_mode_comptable",
 n:"Ce réglage sert seulement à l'export : les soldes fournisseurs de DigiStock ne changent pas. Les achats d'une même facture fournisseur (même fournisseur, même date, même référence) sont regroupés en une seule pièce.",
 q:"Mes achats sont HT ou TTC ?",
 ic:"i-cart",
 b:["Outils › « Mode comptable… »","Prix d'achat : TTC ou HT","Taux de TVA, puis « Enregistrer »"]},
{id:"as-compta-logiciel",
 cat:"Comptabilité",
 t:"Importer l'export dans le logiciel du comptable (Sage ou autre)",
 k:"sage importer import logiciel comptable ciel saari quickbooks odoo compatible format fichier colonne import ecritures fiduciaire cabinet",
 a:"L'export est un format général, le même pour tous les comptables : une ligne par écriture avec Date, Journal, N° pièce, Compte, Intitulé, Tiers, ICE, Libellé, Débit, Crédit. Presque tous les logiciels comptables (Sage et les autres) savent importer ce genre de fichier Excel.",
 s:["Envoyez le fichier au comptable.","La première fois, il règle l'import de son logiciel en indiquant quelle colonne est quoi (date, compte, débit, crédit…).","Les mois suivants, l'import se fait en un clic avec le même réglage."],
 p:"Outils › Export comptable du mois",
 img:"doc_export_comptable",
 n:"Le comptable peut aussi simplement lire le fichier et saisir lui-même. Si son logiciel demande d'autres numéros de comptes, changez-les dans Outils › « Mode comptable… ».",
 q:"Compatible avec le logiciel du comptable ?",
 ic:"i-import",
 b:["Format général : une ligne par écriture","Le comptable règle son import une fois","Ensuite : un clic par mois"]},
{id:"as-scan",
 cat:"Paiements & chèques",
 t:"Scanner un chèque, un effet ou un BL avec le téléphone",
 k:"scan scanner photo photographier telephone portable smartphone iphone camera cheque effet traite bl bon de livraison lire automatiquement digi scan qr code",
 a:"Le téléphone sert de scanner. Le document arrive tout seul dans DigiClient : l'image à gauche, les champs déjà remplis à droite. Vous vérifiez, vous cliquez « Valider » : rien n'est enregistré sans ce clic.",
 s:["Une seule fois (administrateur) : Outils › « Scan par téléphone… », collez la clé DigiGestion, « Enregistrer » : un QR code s'affiche. Visez-le avec le téléphone, ouvrez le lien, autorisez la caméra, puis ajoutez « DigiGestion » sur l'écran d'accueil.","Fiche client › « Scanner » › chèque, effet ou bon de livraison : le téléphone passe sur ce client. Ou scannez directement depuis le téléphone.","Vérifiez les champs : ce qui est en orange est à contrôler (lecture incertaine, montants différents, chèque postdaté).","« Valider » : le paiement est créé (ou le BL s'ouvre déjà rempli), puis la fiche du client s'ouvre sur la ligne enregistrée."],
 p:"DigiClient › Fiche client › Scanner",
 img:"dlg_scan_cheque",
 n:"Le scan a besoin d'internet ; sans connexion, la saisie à la main marche comme avant. Depuis la 1.35, le scan est réservé aux comptes administrateurs. Les images restent sur ce PC (Fiche client › Plus › « Documents scannés… »). Chaque PC a ses propres téléphones.",
 q:"Scanner un chèque avec le téléphone ?",
 ic:"i-mobile",
 b:["Fiche client › « Scanner »","Photographiez le chèque","Vérifiez, puis « Valider »"]},
{id:"as-maj",
 cat:"Réseau & comptes",
 t:"Installer la nouvelle version (mise à jour automatique)",
 k:"mise a jour mettre a jour nouvelle version installer maintenant fermeture bandeau telecharger version recente upgrade actualiser logiciel",
 a:"Depuis la 1.24, DigiGestion télécharge tout seul la nouvelle version en arrière-plan et vérifie le fichier. Le bandeau de l'écran d'accueil propose alors « Installer maintenant » ou « À la fermeture ».",
 s:["Le bandeau de l'écran d'accueil indique « La version … est prête ».","« Installer maintenant » : DigiGestion se ferme (avec la sauvegarde habituelle), installe, puis se rouvre. Ou « À la fermeture » (« Annuler » pour changer d'avis).","Windows demande « Autoriser cette application ? » : cliquez Oui."],
 p:"Écran d'accueil › bandeau",
 img:"bienvenue",
 n:"Les données (C:\\ProgramData\\Digi) ne sont jamais touchées. Un poste secondaire attend que le poste principal soit à jour. Pour passer à la 1.24 depuis une version plus ancienne : lancez l'installateur à la main, une dernière fois.",
 q:"Installer la nouvelle version ?",
 ic:"i-refresh",
 b:["Le bandeau de l'accueil la propose","« Installer maintenant » ou « À la fermeture »","Windows demande : cliquez Oui"]},
{id:"as-annuler-bl",
 cat:"Commandes & livraisons",
 t:"Annuler un bon de livraison (le client se désiste)",
 k:"annuler bl annulation bon de livraison desiste desistement client annule commande annulee supprimer bl retablir garder numero",
 a:"Ne supprimez pas le BL : annulez-le. Il garde son numéro, ne compte plus nulle part, et la marchandise revient dans le stock.",
 s:["Fiche du client : cliquez sur une ligne du BL.","« Bon de livraison ▾ » › « Annuler ce BL ». Motif facultatif (ex. « le client a annulé sa commande »).","S'il venait d'une commande : cochez « Annuler aussi le document lié », ou décochez pour que la marchandise redevienne « à livrer »."],
 p:"DigiClient › Fiche client › Bon de livraison ▾",
 img:"dc_fiche",
 n:"Les lignes restent visibles, grisées et barrées (type « BL annulé »). Erreur ? « Rétablir ce BL » remet tout comme avant. Un BL d'un mois clôturé ne peut pas être annulé : rouvrez le mois d'abord.",
 q:"Le client annule après le BL ?",
 ic:"i-ban",
 b:["Cliquez sur une ligne du BL","« Bon de livraison ▾ » › « Annuler ce BL »","Numéro gardé, stock rendu, solde corrigé"]},
{id:"as-representer",
 cat:"Paiements & chèques",
 t:"Représenter un chèque ou un effet impayé",
 k:"representer redeposer remettre en banque cheque impaye effet impaye deuxieme fois nouveau depot",
 a:"Le chèque est revenu impayé et le client demande de le redéposer : choisissez la ligne « Impayé », puis « Représenter ce chèque ». Il redevient « En attente », avec le même numéro, le même montant et la même échéance.",
 s:["Fiche du client : cliquez sur la ligne « Impayé ».","« Chèque impayé ▾ » (ou « Effet impayé ▾ ») › « Représenter ce chèque ».","Choisissez la date du nouveau dépôt. Quand la banque a payé, encaissez-le comme d'habitude."],
 p:"DigiClient › Fiche client › Chèque impayé ▾",
 n:"Le titre sort du « Total impayé » et de l'état Impayé de l'échéancier. L'impayé reste dans l'historique. S'il revient encore impayé, saisissez le nouvel impayé : il pourra être représenté de nouveau.",
 q:"Le client redonne un chèque impayé ?",
 ic:"i-refresh",
 b:["Cliquez sur la ligne « Impayé »","« Chèque impayé ▾ » › « Représenter »","Il revient à encaisser, même numéro"]},
{id:"as-cloture",
 cat:"Confort & affichage",
 t:"Verrouiller les mois terminés (clôture de période)",
 k:"cloture cloturer verrouiller mois termine bloquer modification ancien bl comptable periode rouvrir ouvrir mois",
 a:"Outils › « Clôture de période… » (administrateur) : un mois clôturé ne peut plus recevoir, perdre ni changer d'opération. Chaque mois se rouvre seul, quand vous voulez.",
 s:["Outils › « Clôture de période… ».","Choisissez le mois et l'année, puis « Clôturer ce mois ».","Pour corriger : « Rouvrir ce mois » à côté du mois, corrigez, puis clôturez-le de nouveau."],
 p:"DigiClient › Outils › Clôture de période",
 img:"dlg_cloture",
 n:"Facultatif. Les encaissements du mois en cours ne sont pas gênés.",
 q:"Empêcher de modifier un vieux BL ?",
 ic:"i-lock",
 b:["Outils › « Clôture de période… »","Clôturez les mois terminés","Une erreur ? « Rouvrir ce mois »"]},
{id:"as-informations",
 cat:"Clients & soldes",
 t:"Savoir quels clients relancer, quel stock dort, quelle marge je fais",
 k:"informations indicateurs relancer clients qui ne commandent plus risque concentration stock qui dort dormant marge article saisonnalite tendance an dernier comparer",
 a:"La page « Informations » de DigiClient donne des indicateurs simples, en trois onglets : Clients (à relancer, à risque, concentration du CA), Articles et stock (articles qui marchent, stock qui dort, marge), Tendances (CA mois par mois comparé à l'an dernier).",
 s:["Menu de gauche › « Informations ».","Choisissez l'onglet : Clients, Articles et stock, ou Tendances.","Clic droit sur l'en-tête d'un tableau pour l'exporter vers Excel."],
 p:"DigiClient › Informations",
 img:"dc_informations",
 n:"L'accès à cette page se donne ou non à chaque employé (Outils › Gestion des comptes).",
 q:"Quels clients relancer ?",
 ic:"i-bulb",
 b:["Page « Informations » › Clients","« Ne commandent plus » et « À risque »","Relancez-les en priorité"]},
{id:"as-en-attente",
 cat:"Commandes & livraisons",
 t:"Retrouver les devis et commandes en attente ou sans suite",
 k:"en attente sans suite devis oublie commande pas livree refuse annule bl annules liste depuis jours relance",
 a:"Une seule fenêtre réunit les devis et bons de commande pas encore (ou pas entièrement) livrés, toutes années confondues, ceux qui n'ont pas eu de suite, et les BL annulés.",
 s:["Accueil : cliquez sur la carte « Devis / commandes en attente » ou « Sans suite ». Ou page « Devis et commandes » › « En attente et sans suite… ».","Onglets : En attente (« depuis X jours », en rouge au-delà de 30 jours), Sans suite, BL annulés.","Double-clic ou « Ouvrir la fiche client » pour agir."],
 p:"DigiClient › Accueil ou Devis et commandes",
 img:"dlg_en_attente",
 n:"Le filtre « À traiter » de « Devis et commandes » montre aussi les documents en attente de toutes les années : un devis de décembre ne disparaît plus au 1er janvier.",
 q:"Mes devis oubliés ?",
 ic:"i-history",
 b:["Accueil › carte « en attente »","Les plus anciens en haut","Double-clic : la fiche du client"]},
{id:"as-excel",
 cat:"Confort & affichage",
 t:"Exporter un tableau vers Excel",
 k:"excel exporter export tableau xlsx copier liste ctrl+e",
 a:"Fichier › « Exporter le tableau vers Excel… » (Ctrl+E) : le tableau de la page affichée, tel qu'il est à l'écran (colonnes, filtres, tri). Montants en vrais nombres, dates en vraies dates.",
 s:["Ouvrez la page et réglez filtres et tri.","Ctrl+E, ou clic droit sur l'en-tête du tableau › « Exporter ce tableau vers Excel… ».","« Ouvrir dans Excel »."],
 p:"Fichier › Exporter le tableau vers Excel",
 n:"Marche dans DigiClient et DigiStock. Pour toutes les données d'un coup : Fichier › « Exporter toutes les données… ».",
 q:"Mettre un tableau dans Excel ?",
 ic:"i-excel",
 b:["Ouvrez le tableau voulu","Ctrl+E (ou clic droit sur l'en-tête)","« Ouvrir dans Excel »"]},
{id:"as-masquer",
 cat:"Commandes & livraisons",
 t:"Imprimer un BL sans les prix (ou sans logo)",
 k:"imprimer bl sans prix cacher prix masquer tva logo neutre pied de page entreprise impression",
 a:"Dans l'aperçu d'un BL, la barre « Masquer à l'impression » a des cases : Prix et montants, TVA, Logo, Nom de l'entreprise, Pied de page. L'aperçu se met à jour tout de suite.",
 s:["Fiche client › ligne du BL › « Bon de livraison ▾ » › « Imprimer le BL ».","Cochez ce qu'il faut cacher (ex. « Prix et montants »).","Imprimez ou enregistrez en PDF."],
 p:"Aperçu du BL › Masquer à l'impression",
 n:"Zoom de l'aperçu : Ctrl + molette, « Page entière » ou « Largeur ».",
 q:"Imprimer un BL sans les prix ?",
 ic:"i-eye-off",
 b:["Imprimer le BL","Barre « Masquer à l'impression »","Cochez « Prix et montants »"]},
{id:"as-saisie",
 cat:"Confort & affichage",
 t:"Taper un montant sans effacer le 0,00",
 k:"saisie directe 0,00 effacer zero case montant quantite taper vide clic tab",
 a:"Partout, une case qui affiche « 0,00 » se vide quand on clique dedans (ou qu'on y arrive avec Tab) : on tape directement. Quittée sans rien taper, elle revient à « 0,00 ».",
 s:["Cliquez dans la case : elle se vide.","Tapez le nombre (virgule ou point)."],
 p:"Toutes les cases de nombres",
 n:"Une case qui contient déjà un montant n'est jamais vidée."},
{id:"as-taille-texte",
 cat:"Confort & affichage",
 t:"Agrandir le texte du logiciel",
 k:"taille texte police grand petit lire lisible ecran yeux zoom agrandir",
 a:"Paramètres › Affichage › « Taille du texte » : Petit, Normal, Grand ou Très grand. S'applique tout de suite, partout.",
 s:["Outils › Paramètres › Affichage.","« Taille du texte » : choisissez, c'est appliqué."],
 p:"Outils › Paramètres › Affichage",
 n:"La fenêtre ne dépasse jamais l'écran, même avec le zoom de Windows à 125 % ou 150 %."},
{id:"as-etat-sauvegardes",
 cat:"Sauvegardes",
 t:"Vérifier que mes sauvegardes sont à jour",
 k:"etat sauvegardes sante verifier derniere copie cle usb google drive a jour pastille",
 a:"Paramètres › Sauvegarde › « État des sauvegardes » : la dernière copie sur le PC, sur la clé USB et sur Google Drive, avec la date, l'heure et une pastille verte (à jour) ou rouge (en retard ou absente).",
 s:["Outils › Paramètres › Sauvegarde.","« État des sauvegardes » › « Actualiser »."],
 p:"Outils › Paramètres › Sauvegarde"},
{id:"as-devis",
 cat:"Commandes & livraisons",
 t:"Faire un devis, puis le transformer en bon de commande",
 k:"devis proforma offre prix proposition bon de commande commande accepte accepter transformer client numero D-2026",
 a:"Un devis (D-2026-0001) se prépare comme un BL, mais il ne change ni le solde du client ni le stock. Quand le client accepte, un clic le transforme en bon de commande (BC-2026-0001).",
 s:["Fiche du client › bouton « Devis / commande » › « Nouveau devis… » (ou page « Devis et commandes » › « Nouveau devis »).","Ajoutez les articles : le prix spécial du client est proposé tout seul. Indiquez la date de validité et des notes si besoin.","Enregistrez, ou « Enregistrer et imprimer » pour l'envoyer au client.","Le client accepte : dans « Devis et commandes », sélectionnez le devis › « Devis accepté → bon de commande »."],
 p:"DigiClient › Devis et commandes",
 img:"dlg_devis",
 n:"Changez le statut (En attente, Accepté, Refusé…) avec « Changer le statut ». Rien n'est jamais compté dans le chiffre d'affaires tant qu'aucun BL n'est enregistré.",
 q:"Faire un devis ?",
 ic:"i-file",
 b:["Fiche client › « Devis / commande »","Ajoutez les articles, enregistrez","Accepté ? « Devis accepté → bon de commande »"]},
{id:"as-partiel",
 cat:"Commandes & livraisons",
 t:"Livrer un bon de commande en partie (livraison partielle)",
 k:"partiel partielle partiellement livrer une partie seulement pas tout reste a livrer bon de commande transformer en bl bl en deux fois quantite moins livraison incomplete",
 a:"Au moment de transformer un bon de commande en BL, DigiGestion vous demande ce qui part ligne par ligne. Baissez la quantité « À livrer » : le BL ne contient que ça, et le reste attend sur la commande.",
 s:["Page « Devis et commandes » : sélectionnez le bon de commande › « Transformer en bon de livraison ».","Une fenêtre affiche pour chaque ligne : Commandé, Déjà livré, Reste, À livrer. Tapez la quantité qui part maintenant (ex. 150 au lieu de 250). Mettez 0 pour une ligne qui ne part pas.","« Préparer le bon de livraison » : le BL s'ouvre déjà rempli, avec son numéro automatique. Choisissez la source (dépôt) puis « Enregistrer le BL ».","La commande passe « Partiellement livrée », la colonne « Reste à livrer » affiche ce qui manque et « BL lié » garde le numéro du BL. Recommencez plus tard pour le reste : elle passera « Livrée »."],
 p:"DigiClient › Devis et commandes › Transformer en bon de livraison",
 img:"dlg_livrer_commandes",
 n:"Si vous supprimez entièrement un BL qui livrait une commande, ce qu'il livrait redevient « à livrer » sur la commande. Ça marche aussi pour un devis (statut « Partiellement livré »).",
 q:"Livrer une commande en 2 fois ?",
 ic:"i-truck",
 b:["Devis et commandes › « Transformer en BL »","Baissez la quantité « À livrer »","Le reste attend : statut « Partiellement livrée »"]},
{id:"as-regrouper",
 cat:"Commandes & livraisons",
 t:"Livrer plusieurs bons de commande dans un seul bon de livraison",
 k:"plusieurs bons de commande un seul bl regrouper fusionner grouper rassembler commandes combiner deux commandes meme bl",
 a:"Cochez plusieurs bons de commande du même client : toutes leurs lignes arrivent dans un seul BL. Vous pouvez en plus livrer chaque ligne en partie.",
 s:["Page « Devis et commandes » : sélectionnez les bons de commande du client en maintenant la touche Ctrl, puis « Transformer en bon de livraison ». Ou depuis la fiche du client : « Plus » › « Livrer des bons de commande… ».","Dans la fenêtre, cochez les documents à livrer. Leurs lignes s'affichent avec ce qui reste.","Ajustez « À livrer » si une ligne ne part pas en entier, puis « Préparer le bon de livraison ».","Le BL indique en haut « Ce bon livre : BC-2026-0005, BC-2026-0004 ». Enregistrez : chaque commande est mise à jour."],
 p:"DigiClient › Devis et commandes (Ctrl + clic)",
 img:"dlg_bl_depuis_bc",
 n:"Un BL est toujours pour UN seul client : des commandes de clients différents ne peuvent pas être regroupées.",
 q:"3 commandes, 1 seul BL ?",
 ic:"i-list",
 b:["Sélectionnez-les avec Ctrl + clic","« Transformer en bon de livraison »","Toutes les lignes arrivent dans un BL"]},
{id:"as-numero",
 cat:"Commandes & livraisons",
 t:"Numéro de BL automatique (2600001, 2600002…)",
 k:"numero bl automatique compteur numerotation 2600001 2700001 changer numero modifier numero annee",
 a:"Chaque nouveau BL reçoit tout seul un numéro : l'année sur deux chiffres puis un compteur sur 5 chiffres. 2600001, 2600002… et 2700001 au 1er janvier.",
 s:["Ouvrez un nouveau bon de livraison : le champ « N° BL » est déjà rempli.","Vous pouvez le changer à la main ; le compteur suit ensuite le plus grand numéro.","Si un autre poste a pris le même numéro entre-temps, le suivant est pris automatiquement à l'enregistrement."],
 p:"Fenêtre « Nouveau bon de livraison »",
 img:"dlg_bl_nouveau",
 n:"Les BL déjà faits gardent leur ancien numéro, le compteur continue après eux. Les bons de retour ont leur propre numéro (R-2026-0001).",
 q:"D'où vient le n° de BL ?",
 ic:"i-tag",
 b:["Il se met tout seul : 2600001, 2600002…","Vous pouvez le changer à la main","Il repart à 2700001 au 1er janvier"]},
{id:"as-bl",
 cat:"Commandes & livraisons",
 t:"Saisir un bon de livraison de plusieurs articles",
 k:"bon de livraison bl nouveau saisir plusieurs articles lignes metrage prix source depot enregistrer",
 a:"Un BL se saisit en une fois : l'en-tête (client, date, N° BL, type de livraison, dépôt source) puis une ligne par article. Un seul « Enregistrer ».",
 s:["Fiche du client (ou page Opérations) › « Nouveau bon de livraison ».","Choisissez le type de livraison et la « Source par défaut » (le dépôt d'où part la marchandise).","Une ligne par article : le prix spécial du client est proposé, le stock disponible s'affiche à droite.","« Enregistrer le BL » : le solde du client augmente et le stock du dépôt baisse."],
 p:"DigiClient › Fiche client › Nouveau bon de livraison",
 img:"dlg_bon_livraison",
 n:"Tout ou rien : s'il y a une erreur sur une ligne, rien n'est enregistré. « Modifier le BL complet » rouvre toutes les lignes d'un BL déjà saisi."},
{id:"as-remise",
 cat:"Commandes & livraisons",
 t:"Faire une remise sur une ligne",
 k:"remise reduction rabais prix negocie prix/m montant remise ristourne",
 a:"Dans le BL, chaque ligne a un « Type de remise » : « Prix/m » remplace le prix unitaire par un prix négocié, « Montant » retire une somme du total de la ligne.",
 s:["Dans la ligne, choisissez « Prix/m » ou « Montant » dans « Type de remise ».","Tapez la valeur dans « Remise » : par exemple 18 (prix au mètre négocié) ou 40 (dirhams retirés).","Le montant de la ligne se recalcule tout de suite."],
 p:"Bon de livraison › colonnes Type de remise / Remise",
 n:"La remise n'est jamais affichée sur la facture ni sur le BL imprimés : le prix unitaire imprimé est celui qui retombe juste sur le montant."},
{id:"as-retour",
 cat:"Commandes & livraisons",
 t:"Le client rend de la marchandise (bon de retour)",
 k:"retour client rend rendu marchandise avoir marchandise bon de retour retourner remettre en stock R-2026",
 a:"Le bon de retour fonctionne comme un BL à l'envers : plusieurs articles d'un coup, le solde du client baisse et la marchandise revient dans le dépôt choisi.",
 s:["Fiche du client › « Plus » › « Nouveau bon de retour ».","Choisissez « Retour vers » (le dépôt où la marchandise revient), puis une ligne par article rendu.","« Enregistrer le bon de retour ». Il est numéroté R-2026-0001 et s'imprime comme « Bon de retour »."],
 p:"DigiClient › Fiche client › Plus › Nouveau bon de retour",
 img:"dlg_bon_retour",
 n:"Sans « Retour vers », le solde baisse mais rien ne revient en stock.",
 q:"Le client rend de la marchandise ?",
 ic:"i-swap",
 b:["Fiche client › Plus › « Nouveau bon de retour »","Choisissez « Retour vers » (le dépôt)","Solde baisse, stock remonte"]},
{id:"as-imprimer",
 cat:"Commandes & livraisons",
 t:"Imprimer un BL, une facture ou un relevé",
 k:"imprimer impression pdf facture bl relevé document enregistrer en pdf imprimante logo",
 a:"Cliquez sur une ligne de livraison dans la fiche client : les boutons « Imprimer le BL » et « Imprimer la facture » apparaissent. Le relevé de compte est dans « Plus ».",
 s:["Fiche du client : cliquez sur une ligne du BL.","« Imprimer le BL » ou « Imprimer la facture » : un aperçu s'ouvre.","« Enregistrer en PDF » pour l'envoyer par WhatsApp ou e-mail, ou « Imprimer »."],
 p:"DigiClient › Fiche client",
 img:"dc_fiche",
 n:"Votre logo s'imprime en haut des documents : Paramètres › Entreprise › « Logo de l'entreprise ». Le pied de page (RC, IF, ICE, adresse) se règle au même endroit."},
{id:"as-types-livraison",
 cat:"Commandes & livraisons",
 t:"Ajouter un type de livraison (CTM, Retrait sur place…)",
 k:"type de livraison camion maroc express ctm retrait transport transporteur liste ajouter",
 a:"Les types de livraison sont votre propre liste : Paramètres › Listes › « Types de livraison », un par ligne.",
 s:["Outils › Paramètres… › onglet Listes.","Dans « Types de livraison », écrivez un type par ligne (Camion, Maroc Express, CTM, Retrait sur place…).","Enregistrez : ils sont proposés dans chaque BL."],
 p:"Outils › Paramètres › Listes",
 n:"Un type retiré reste affiché sur les anciennes opérations."},
{id:"as-paiements",
 cat:"Paiements & chèques",
 t:"Enregistrer plusieurs chèques d'un client en une fois",
 k:"plusieurs cheques paiements en une fois nouveaux paiements reglement client remet cheques effets",
 a:"« Nouveaux paiements » ouvre une grille : une ligne par chèque, effet, espèce ou virement, avec le total en bas.",
 s:["Fiche du client (ou page Opérations) › « Nouveaux paiements ».","Une ligne par paiement : mode, N° du chèque, échéance, montant, statut.","« Enregistrer les paiements »."],
 p:"DigiClient › Fiche client › Nouveaux paiements",
 img:"dlg_reglements",
 n:"Un chèque à échéance ou un effet est enregistré « En attente » : il apparaît dans l'Échéancier jusqu'à son encaissement.",
 q:"5 chèques d'un coup ?",
 ic:"i-list",
 b:["Fiche client › « Nouveaux paiements »","Une ligne par chèque","Un seul « Enregistrer »"]},
{id:"as-encaisser",
 cat:"Paiements & chèques",
 t:"Encaisser un chèque qui était « En attente »",
 k:"encaisser encaissement cheque en attente echeance banque passer depot cheque encaisse",
 a:"Le plus rapide : page « Échéancier », cliquez sur le chèque › « Encaisser… », choisissez la date puis « Encaissé ». Ou créez une opération « Encaissement » dans la fiche du client : vous choisissez le chèque dans la liste, tout se remplit seul.",
 s:["Page « Échéancier » : cliquez sur le chèque ou l'effet « En attente ».","« Encaisser… » : choisissez la date, puis « Encaissé » (ou « Revenu impayé »).","Autre chemin : Fiche du client › « Nouvelle opération » › type « Encaissement », choisissez le chèque, indiquez la date."],
 p:"DigiClient › Fiche client › Nouvelle opération › Encaissement",
 n:"La ligne d'origine reste visible, grisée en italique avec « ✓ encaissé le … ». Un même chèque ne peut pas être encaissé deux fois.",
 q:"Le chèque est passé à la banque ?",
 ic:"i-check",
 b:["Échéancier : cliquez sur le chèque","« Encaisser… », choisissez la date","« Encaissé » : c'est fait"]},
{id:"as-solde-instance",
 cat:"Paiements & chèques",
 t:"Différence entre Solde client et Instance",
 k:"solde instance difference dette client doit cheque en attente securise encaisse",
 a:"Le Solde, c'est ce que le client vous doit une fois ses chèques remis déduits. L'Instance, c'est ce qui n'est pas encore réellement encaissé. Un chèque « En attente » baisse le Solde tout de suite, et l'Instance seulement à l'encaissement.",
 s:["Une livraison augmente les deux.","Un chèque à échéance reçu baisse le Solde, pas l'Instance.","À l'encaissement, l'Instance baisse à son tour.","Un paiement en espèces ou un virement baisse les deux à la fois."],
 p:"DigiClient › Fiche client (en haut à droite)",
 n:"Essayez le simulateur « Solde et Instance » sur ce site pour le voir en direct."},
{id:"as-impaye",
 cat:"Paiements & chèques",
 t:"Un chèque revient impayé",
 k:"impaye cheque impaye rejete refuse sans provision retour banque represente",
 a:"Enregistrez une opération « Impayé » avec le numéro du chèque : son effet est annulé et le solde du client remonte.",
 s:["Fiche du client › « Nouvelle opération » › type « Impayé ».","Indiquez le mode, le numéro du chèque, le montant et la date de l'impayé.","Enregistrez : le chèque ne compte plus."],
 p:"DigiClient › Fiche client › Nouvelle opération › Impayé",
 n:"Le « Total impayé » en haut de la fiche client passe en rouge. Le client redonne le chèque ? « Chèque impayé ▾ » › « Représenter ce chèque ». Il règle autrement (espèces…) ? « Marquer réglé ». Depuis l'échéancier, « Encaisser… » › « Revenu impayé » marche aussi.",
 q:"Chèque revenu impayé ?",
 ic:"i-warn",
 b:["Nouvelle opération › type « Impayé »","Numéro du chèque et montant","Le solde du client remonte"]},
{id:"as-echeancier",
 cat:"Paiements & chèques",
 t:"Voir les chèques en retard",
 k:"cheques en retard retard echeancier echeance alerte effets a encaisser cette semaine",
 a:"La page « Échéancier » liste tous les chèques et effets en attente. Les retards sont en rouge, ceux des 7 prochains jours en orange. L'alerte en bas de l'écran y mène en un clic.",
 s:["Cliquez sur « ⚠ N chèque(s) en retard » en bas à droite : l'Échéancier s'ouvre avec les filtres remis à zéro.","Ou ouvrez la page « Échéancier » dans le menu de gauche.","Cliquez sur une ligne puis « Ouvrir la fiche du client » pour agir."],
 p:"DigiClient › Échéancier",
 img:"dc_echeancier"},
{id:"as-avoir",
 cat:"Paiements & chèques",
 t:"Faire un geste commercial (avoir financier)",
 k:"avoir financier geste commercial reduction apres coup baisser solde credit client",
 a:"Une opération « Avoir financier » baisse le solde du client sans toucher au stock.",
 s:["Fiche du client › « Nouvelle opération » › type « Avoir financier ».","Montant et note (ex. « Geste commercial »), puis enregistrez."],
 p:"DigiClient › Fiche client › Nouvelle opération"},
{id:"as-releve-tri",
 cat:"Paiements & chèques",
 t:"Trier la fiche client par échéance",
 k:"trier tri echeance plus proche plus ancienne ordre fiche client",
 a:"En haut de la fiche client, « Trier par » : date de l'opération, échéance la plus proche ou la plus ancienne d'abord.",
 s:["Fiche du client › liste « Trier par » en haut à droite du tableau."],
 p:"DigiClient › Fiche client › Trier par"},
{id:"as-annee",
 cat:"Clients & soldes",
 t:"Année de travail et report du solde au 1er janvier",
 k:"annee de travail report 1er janvier changer annee annee precedente 2025 2027 solde reporte nouvelle annee",
 a:"En bas du menu de gauche, choisissez l'année : la fiche client, le chiffre d'affaires, les statistiques, les devis, les mouvements et les achats n'affichent qu'elle. Ce que le client doit au 31 décembre est reporté tout seul.",
 s:["Menu de gauche › en bas, « Année de travail » : choisissez l'année.","La fiche commence par « Report au 01/01/… : solde …, instance … ».","Les chèques pas encore encaissés restent dans l'Échéancier, quelle que soit leur année."],
 p:"Menu de gauche › Année de travail",
 n:"Par défaut, c'est l'année en cours, qui change seule au 1er janvier. Rien n'est jamais effacé : c'est un simple filtre.",
 q:"Nouvelle année, et les soldes ?",
 ic:"i-cal",
 b:["Rien à faire : report automatique","Choisissez l'année en bas du menu","« Toutes les années » pour tout voir"]},
{id:"as-plusieurs-annees",
 cat:"Clients & soldes",
 t:"Voir plusieurs années ensemble",
 k:"plusieurs annees ensemble toutes les annees periode filtrer par periode historique complet",
 a:"Cochez « Filtrer par période » et choisissez vos dates (ex. du 01/01/2025 au 31/12/2026), ou choisissez « Toutes les années » dans l'année de travail.",
 s:["Dans la page (fiche client, chiffre d'affaires…), cochez « Filtrer par période ».","Choisissez « Du » et « Au » avec le calendrier."],
 p:"Case « Filtrer par période »"},
{id:"as-import-clients",
 cat:"Clients & soldes",
 t:"Reprendre mes clients et leurs soldes depuis Excel",
 k:"importer clients excel fichier solde de depart reprise ancien logiciel cahier import",
 a:"Fichier › « Importer des clients… » : une colonne Nom (obligatoire) et, si vous voulez, Ville, Commercial, Téléphone, Solde initial, Instance initiale.",
 s:["Préparez le fichier (le modèle et toutes les règles sont dans l'onglet « Imports » de ce site).","Fichier › « Importer des clients… » › choisissez le fichier : un aperçu montre chaque ligne.","Cliquez « Importer »."],
 p:"DigiClient › Fichier › Importer des clients…",
 n:"Un client déjà présent est proposé en « Ignorer » ou « Mettre à jour » : la mise à jour ne touche jamais au solde ni à l'historique."},
{id:"as-commercial",
 cat:"Clients & soldes",
 t:"Suivre les ventes par commercial",
 k:"commercial vendeur representant ventes par commercial ca commercial filtre",
 a:"Rattachez chaque client à un commercial (fiche client › Modifier). Le chiffre d'affaires, les soldes et les statistiques se filtrent ensuite par commercial.",
 s:["Paramètres › Listes : ajoutez vos commerciaux.","Clients › sélectionnez un client › « Modifier » › Commercial.","Chiffre d'affaires › filtre « Commercial », ou cochez « Détail » pour le détail par commercial."],
 p:"DigiClient › Chiffre d'affaires",
 img:"dc_ca"},
{id:"as-note",
 cat:"Clients & soldes",
 t:"Qui sont mes meilleurs clients ? (note /100)",
 k:"meilleur client note 100 classement bon payeur mauvais payeur delai de paiement encaisse impayes statistiques",
 a:"La page « Statistiques » donne à chaque client une note /100 : montant encaissé, délai de paiement réel (de la livraison à l'encaissement) et part d'impayés, à parts égales. Le meilleur client est la meilleure note.",
 s:["Menu de gauche › « Statistiques ».","Filtrez par ville, commercial ou période ; triez sur « Note /100 » ou « Délai de paiement ».","En bas : meilleur client, meilleur commercial et délai moyen."],
 p:"DigiClient › Statistiques",
 img:"dc_statistiques",
 n:"Un délai négatif veut dire que le client a payé avant la livraison.",
 q:"Mon meilleur client ?",
 ic:"i-chart",
 b:["Page « Statistiques »","Note /100 : encaissé, délai, impayés","Le meilleur est en bas de la page"]},
{id:"as-archiver",
 cat:"Clients & soldes",
 t:"Archiver un client qui n'achète plus",
 k:"archiver client inactif cacher supprimer client reactiver",
 a:"Clients › sélectionnez-le › « Archiver ». Il disparaît des listes mais tout son historique est gardé. Cochez « Afficher les archivés » pour le revoir.",
 s:["Page Clients › cliquez sur le client › « Archiver »."],
 p:"DigiClient › Clients",
 n:"Un client sans aucune opération peut être supprimé ; un client avec un historique s'archive."},
{id:"as-nouvel-article",
 cat:"Stock & articles",
 t:"Créer un article (il apparaît partout)",
 k:"nouvel article creer article ajouter article produit nouveau produit source depot digistock",
 a:"Page « Articles » › « Nouvel article… » : nom, catégorie, unité, prix de base, seuil, prix de revient, code-barres, et les dépôts où il est stocké avec leur quantité. Il est créé dans DigiClient et DigiStock en même temps.",
 s:["Menu de gauche › « Articles » › « Nouvel article… ».","Nom, catégorie, unité (pièce, set, kilo, mètre, carton…), prix de base.","Cochez les dépôts (« Nouvelle source… » s'il manque) et la quantité de départ, ou laissez 0.","« Créer l'article »."],
 p:"DigiClient ou DigiStock › Articles",
 img:"dlg_fiche_article"},
{id:"as-articles",
 cat:"Stock & articles",
 t:"La page Articles : tout sur un article au même endroit",
 k:"page articles liste articles catalogue categorie stock par depot prix spéciaux seuil prix de revient code barre rupture sous le seuil filtre archiver",
 a:"La page « Articles » (dans DigiClient et DigiStock) montre une ligne par article : catégorie, unité, stock total et de chaque dépôt, prix de base, prix spéciaux, seuil, prix de revient, code-barres. Ce que vous y changez s'applique partout.",
 s:["Menu de gauche › « Articles ». Triez en cliquant sur une colonne.","Filtrez : catégorie, dépôt, « Afficher » en rupture (rouge), sous le seuil (orange), archivés.","Double-clic sur un prix de base pour le changer ; double-clic sur un article pour tout modifier (nom, stock par dépôt…)."],
 p:"DigiClient ou DigiStock › Articles",
 img:"dc_articles",
 n:"Changer une quantité dans la fiche crée un « Ajustement inventaire » daté, visible dans Mouvements et envoyé aux autres postes.",
 q:"Tout voir sur un article ?",
 ic:"i-box",
 b:["Menu de gauche › « Articles »","Stock par dépôt, prix, seuil, code-barres","Double-clic pour tout modifier"]},
{id:"as-archiver-article",
 cat:"Stock & articles",
 t:"Ne plus voir un article qu'on ne vend plus",
 k:"archiver article supprimer article ne plus vendre cacher article reactiver",
 a:"Page « Articles » › « Archiver » : l'article disparaît partout (liste, tarifs, DigiStock), mais son stock et son historique sont gardés. « Afficher : Archivés » puis « Réactiver » le remet.",
 s:["Page « Articles » › sélectionnez l'article › « Archiver »."],
 p:"Articles",
 n:"« Supprimer… » n'efface définitivement qu'un article sans aucun historique ; sinon DigiGestion propose de l'archiver."},
{id:"as-transfert",
 cat:"Stock & articles",
 t:"Déplacer de la marchandise d'un dépôt à un autre",
 k:"transfert transferer deplacer depot magasin entrepot envoyer marchandise reassort",
 a:"DigiStock › « Transferts » : article, dépôt de départ, dépôt d'arrivée, quantité. La sortie et l'entrée sont faites en une fois, avec un numéro T-…",
 s:["DigiStock › page « Transferts ».","Choisissez (ou scannez) l'article, « Depuis le dépôt » et « Vers le dépôt ».","Quantité, date, notes (camion, chauffeur…) › « Enregistrer le transfert »."],
 p:"DigiStock › Transferts",
 img:"ds_transferts",
 n:"« Supprimer le transfert » remet les deux dépôts comme avant.",
 q:"Envoyer du stock à l'autre dépôt ?",
 ic:"i-truck",
 b:["DigiStock › « Transferts »","Article, depuis, vers, quantité","Une saisie : sortie + entrée"]},
{id:"as-mouvement-date",
 cat:"Stock & articles",
 t:"Saisir un mouvement à une date passée et filtrer par type",
 k:"mouvement date passee ancienne date filtre type entrees sorties casse ajustements mouvements hier",
 a:"Dans Mouvements, la date se tape au clavier (JJ/MM/AAAA, 5/3/25 marche) ou se choisit au calendrier, et reste après l'enregistrement pour saisir plusieurs mouvements du même jour. Le filtre « Type » montre seulement les entrées, sorties, casses ou ajustements.",
 s:["DigiStock › Mouvements › champ Date : tapez la date ou F4. Le lien « Aujourd'hui » la remet à aujourd'hui.","Au-dessus de la liste : « Type » (Tous, Entrées, Sorties, Casse/Perte, Ajustements inventaire), avec Article, Dépôt et la période."],
 p:"DigiStock › Mouvements",
 img:"ds_mouvements"},
{id:"as-absents",
 cat:"Stock & articles",
 t:"Des articles de DigiClient n'apparaissent pas dans le stock",
 k:"articles absents du stock manquent digistock pas dans le stock mettre en stock source depot",
 a:"À l'ouverture de DigiStock, la fenêtre « Articles absents du stock » liste les articles qui ne sont dans aucun dépôt. Cochez leurs dépôts (ou « Cocher pour tous les articles ») puis « Mettre en stock ».",
 s:["Ouvrez DigiStock (compte administrateur) : la fenêtre s'ouvre seule. Sinon : Outils › « Articles de la liste absents du stock… ».","Cochez une source par article, ou choisissez une source › « Cocher pour tous les articles ».","« Mettre en stock » : ils apparaissent à 0 ; saisissez les quantités dans Comptage, Mouvements ou Achats."],
 p:"DigiStock › Outils",
 img:"dlg_articles_sans_stock"},
{id:"as-historique",
 cat:"Stock & articles",
 t:"Historique d'un article et prix moyen d'achat",
 k:"historique article prix moyen achat cout moyen pondere entrees sorties prix de revient",
 a:"DigiStock › « Historique article » : stock au début, entrées, sorties, stock à la fin, le détail ligne par ligne et le prix moyen d'achat (pondéré par les quantités).",
 s:["DigiStock › « Historique article » : choisissez l'article (et un dépôt, ou tous).","Choisissez la période, ou « Tout l'historique ».","À droite, « Prix d'achat » : prix moyen, premier, dernier, plus bas, plus haut. « Utiliser comme prix de revient » le reprend dans l'inventaire."],
 p:"DigiStock › Historique article",
 img:"ds_historique"},
{id:"as-casse",
 cat:"Stock & articles",
 t:"Déclarer de la casse ou une perte",
 k:"casse perte abime perime vole declarer perte stock bilan des pertes comptable",
 a:"Mouvements › type « Casse/Perte » avec un motif obligatoire (Cassé, Abîmé, Périmé, Volé, Autre). Outils › « Bilan des pertes » donne la liste valorisée pour le comptable.",
 s:["DigiStock › Mouvements › type « Casse/Perte », choisissez le motif.","Outils › « Bilan des pertes (Casse/Perte)… » : période, valeur au prix de revient, aperçu et PDF."],
 p:"DigiStock › Mouvements",
 img:"dlg_pertes"},
{id:"as-comptage",
 cat:"Stock & articles",
 t:"Corriger le stock après un comptage",
 k:"comptage inventaire physique compter rayon ecart corriger stock ajustement",
 a:"DigiStock › « Comptage » : tapez la quantité réellement comptée. L'écart est calculé et le stock corrigé.",
 s:["DigiStock › Comptage : article et dépôt.","« Quantité comptée » : l'écart avec le stock théorique s'affiche.","« Enregistrer l'inventaire »."],
 p:"DigiStock › Comptage",
 img:"ds_comptage"},
{id:"as-inventaire",
 cat:"Stock & articles",
 t:"Valeur du stock et inventaire à une date",
 k:"inventaire valorise valeur du stock date periode stock fin d annee 31 decembre comptable bilan prix de revient",
 a:"DigiStock › « Inventaire » : quantité × prix de revient, dépôt par dépôt ou tous ensemble, à la date choisie (« Inventaire au », aujourd'hui par défaut). En bas : le total par unité.",
 s:["DigiStock › Inventaire : choisissez la source (un dépôt ou tous) et la date (ex. 31/12/2026 pour le bilan).","Double-cliquez sur un prix de revient pour le corriger.","« Aperçu / Imprimer » pour le PDF, ou Ctrl+E pour Excel."],
 p:"DigiStock › Inventaire",
 img:"ds_inventaire",
 n:"Un article sans prix de revient est marqué « — » et signalé sous le total, jamais compté à zéro par erreur."},
{id:"as-reappro",
 cat:"Stock & articles",
 t:"Savoir quoi recommander",
 k:"reapprovisionnement recommander seuil manque rupture commande fournisseur alerte stock bas",
 a:"DigiStock › « Réapprovisionnement » : les articles passés sous leur seuil, dépôt par dépôt, avec la quantité manquante.",
 s:["Fixez le seuil de chaque article dans la page « Articles » (colonne Seuil réappro).","Ouvrez la page « Réapprovisionnement », ou filtrez « Articles » sur « Sous le seuil »."],
 p:"DigiStock › Réapprovisionnement",
 img:"ds_reappro"},
{id:"as-douchette",
 cat:"Stock & articles",
 t:"Utiliser une douchette (lecteur de codes-barres)",
 k:"douchette code barre code-barres scanner lecteur ean scan article",
 a:"Donnez un code-barres à chaque article dans sa fiche (page « Articles » › « Modifier… » › Code-barres : scannez celui du fournisseur). Ensuite, scanner dans un champ « Article » met directement le bon article.",
 s:["Page « Articles » › double-clic sur l'article › champ « Code-barres » : scannez le code (EAN-13, EAN-8, UPC…).","Dans le BL, le bon de retour, le devis, les mouvements, les achats, les transferts ou la recherche : cliquez dans « Article » et scannez."],
 p:"Articles › fiche article",
 img:"dc_articles",
 n:"Un article sans code ? En imprimant ses étiquettes, DigiGestion lui en crée un. La touche Entrée de la douchette ne valide pas la fenêtre.",
 q:"Utiliser une douchette ?",
 ic:"i-search",
 b:["Articles › fiche › scannez le code-barres","Dans le BL, cliquez dans « Article »","Scannez : l'article se met tout seul"]},
{id:"as-etiquettes",
 cat:"Stock & articles",
 t:"Imprimer des étiquettes code-barres",
 k:"etiquettes imprimer etiquette code barre planche a4 autocollante prix",
 a:"DigiStock › Outils › « Imprimer des étiquettes code-barres… » : cochez les articles, le nombre d'étiquettes de chacun, avec ou sans prix. Un PDF A4 de 24 étiquettes (3 × 8, 70 × 37 mm) est créé.",
 s:["Outils › « Imprimer des étiquettes code-barres… ».","Cochez les articles et indiquez le nombre.","« Créer le PDF et l'ouvrir », puis imprimez sur une planche autocollante."],
 p:"DigiStock › Outils",
 img:"dlg_etiquettes",
 q:"Imprimer des étiquettes ?",
 ic:"i-tag",
 b:["DigiStock › Outils › Étiquettes code-barres","Cochez les articles et le nombre","PDF A4 de 24 étiquettes"]},
{id:"as-fusion",
 cat:"Stock & articles",
 t:"Corriger un article mal écrit ou fusionner deux doublons",
 k:"renommer fusionner article doublon mal ecrit faute corriger nom article double",
 a:"Dans la page « Articles », modifiez le nom : il change partout (opérations, BL, tarifs, stock). Si le nouveau nom existe déjà, DigiGestion propose de fusionner les deux articles, stocks additionnés.",
 s:["Page « Articles » › double-clic sur l'article (ou « Modifier… »).","Tapez le bon nom › « Enregistrer ».","Nom déjà pris : acceptez la fusion proposée. (Aussi : Outils › « Renommer / fusionner un article… »)."],
 p:"Articles › Modifier…",
 n:"La fusion est refusée si les unités diffèrent (mètre / unité). Pratique pour les doublons « CHENILLE-NEW » / « CHENILLE NEW »."},
{id:"as-unite",
 cat:"Stock & articles",
 t:"Vendre au mètre ou à la pièce",
 k:"metre metrage quantite piece unite djellaba vendre a la piece au metre",
 a:"Chaque article a son unité (au mètre ou à l'unité). Dans le BL, la case affiche « m » ou « u. » et la colonne s'appelle Métrage ou Quantité selon l'article.",
 s:["Page « Articles » › fiche de l'article › Unité (modifiable tant que l'article n'a aucun mouvement).","Pour changer le mot partout dans DigiClient : Paramètres › Affichage › Unité de travail."],
 p:"Articles › fiche article"},
{id:"as-four",
 cat:"Fournisseurs",
 t:"Suivre ce que je dois à un fournisseur",
 k:"fournisseur dette dois solde fournisseur ce que je dois paye regle relevé fournisseur",
 a:"DigiStock › « Fournisseurs » : pour la période choisie, chaque fournisseur avec ses achats, ses règlements, ce que vous lui devez et ses chèques pas encore débités.",
 s:["DigiStock › Fournisseurs : réglez la période en haut.","Onglet « Fournisseurs » : la situation de tous ; « Fiche fournisseur » : le relevé ligne par ligne et ce que vous lui achetez.","« Imprimer le relevé » depuis la fiche."],
 p:"DigiStock › Fournisseurs",
 img:"ds_fournisseurs",
 n:"Vous lui deviez déjà de l'argent avant DigiGestion ? Fiche › « Modifier le fournisseur… » › Solde de départ.",
 q:"Combien je dois à un fournisseur ?",
 ic:"i-users",
 b:["DigiStock › « Fournisseurs »","Colonne « Solde dû » de chaque fournisseur","« Fiche fournisseur » : le relevé ligne par ligne"]},
{id:"as-facture-four",
 cat:"Fournisseurs",
 t:"Saisir une facture fournisseur de plusieurs articles",
 k:"facture fournisseur achat plusieurs articles reception marchandise achat stock entree",
 a:"Fournisseurs › Achats › « Achat de plusieurs articles (facture) » : toute la facture en une fois, avec le dernier prix d'achat proposé, et le règlement du jour si vous payez tout de suite.",
 s:["DigiStock › Fournisseurs › onglet Achats › « Achat de plusieurs articles (facture) ».","Fournisseur, date, référence de la facture, dépôt par défaut.","Une ligne par article. « Payé maintenant » et le mode si vous réglez sur place.","« Enregistrer l'achat » : le stock augmente."],
 p:"DigiStock › Fournisseurs › Achats",
 img:"dlg_achat_multiple"},
{id:"as-reglement-four",
 cat:"Fournisseurs",
 t:"Payer un fournisseur par chèque et suivre son débit",
 k:"payer fournisseur reglement cheque effet virement debite marquer debite sortie compte",
 a:"Fournisseurs › « Règlements » : espèces, chèque, effet ou virement. Un chèque ou un effet reste « à débiter » jusqu'à ce que vous cliquiez « Marquer débité ».",
 s:["DigiStock › Fournisseurs › Règlements : fournisseur, date, montant, mode, N° du chèque, échéance.","« Enregistrer le règlement ».","Quand le chèque est passé à la banque : sélectionnez-le › « Marquer débité / non débité »."],
 p:"DigiStock › Fournisseurs › Règlements",
 img:"ds_four_reglements",
 n:"« Chèques / effets pas encore débités » montre ce qui va encore sortir du compte, l'échéance dépassée en orange.",
 q:"Payer un fournisseur par chèque ?",
 ic:"i-users",
 b:["Fournisseurs › « Règlements »","Montant, chèque, échéance","Passé à la banque ? « Marquer débité »"]},
{id:"as-four-ca",
 cat:"Fournisseurs",
 t:"Savoir chez qui j'achète le plus",
 k:"achats par fournisseur classement plus gros fournisseur part mois chiffre affaires fournisseur",
 a:"Fournisseurs › « Chiffre d'affaires » : achats par fournisseur et par mois, total et part de chacun, du plus gros au plus petit.",
 s:["DigiStock › Fournisseurs › onglet « Chiffre d'affaires ». Imprimable."],
 p:"DigiStock › Fournisseurs",
 img:"ds_four_ca"},
{id:"as-postes",
 cat:"Réseau & comptes",
 t:"Installer DigiGestion sur plusieurs ordinateurs",
 k:"plusieurs postes ordinateurs reseau poste principal secondaire installer deuxieme pc magasin bureau synchronisation adresse",
 a:"Le premier ordinateur garde les données (poste principal). Sur les autres, choisissez « Ce poste se connecte à un poste déjà installé » et tapez l'adresse du principal. Ils se synchronisent toutes les 15 secondes.",
 s:["Installez DigiGestion sur le poste principal en premier. Son adresse s'affiche dans Paramètres › Réseau.","Sur chaque autre PC : installez, puis à la première question choisissez « se connecte à un poste déjà installé ».","Tapez l'adresse du poste PRINCIPAL et testez la connexion."],
 p:"Première installation / Paramètres › Réseau",
 img:"dlg_choix_poste",
 n:"En bas de la fenêtre : « ● Connecté au poste principal — à jour (11:42:05) ». Installez toujours la nouvelle version sur le principal d'abord. Deux agences éloignées peuvent être reliées par un VPN privé (Tailscale)."},
{id:"as-horsligne",
 cat:"Réseau & comptes",
 t:"Le poste principal est éteint",
 k:"hors ligne poste principal eteint coupure reseau internet travailler quand meme synchroniser plus tard",
 a:"Un poste secondaire s'ouvre quand même (pour un compte déjà connecté sur ce poste dans les 30 derniers jours). La barre du bas affiche « Hors ligne » ; tout reste sur le poste et part tout seul au retour du principal.",
 s:["Travaillez normalement : « Hors ligne » s'affiche en rouge en bas.","Dès que le principal répond, la synchronisation envoie et reçoit tout. Rien à faire."],
 p:"Barre du bas",
 q:"Le PC principal est éteint ?",
 ic:"i-wifi-off",
 b:["Les autres postes s'ouvrent quand même","Tout reste sur le poste (« Hors ligne »)","Tout part seul au retour du principal"]},
{id:"as-stock-postes",
 cat:"Réseau & comptes",
 t:"Le stock n'est pas le même sur tous les postes",
 k:"stock different postes pc ordinateurs pas pareil negatif ecart deux pc synchronisation stock faux",
 a:"Depuis la 1.18.5, DigiGestion remet le même stock sur tous les postes tout seul : chaque livraison a exactement une sortie de stock, et le stock initial du poste principal est envoyé aux autres. Il suffit d'installer la dernière version, sur le poste principal d'abord.",
 s:["Installez la dernière version sur le poste principal et ouvrez-le.","Installez-la ensuite sur les autres postes.","Fusionnez les articles en double (avec tiret / avec espace) dans la page « Articles » : le stock était sur l'un, les livraisons sur l'autre."],
 p:"Tous les postes",
 n:"Le bas de la fenêtre affiche l'heure de la dernière synchronisation : « ● Connecté au poste principal — à jour (11:42:05) »."},
{id:"as-comptes",
 cat:"Réseau & comptes",
 t:"Créer un compte employé ou changer ses droits",
 k:"compte employe utilisateur droits acces role lecture seule admin mot de passe provisoire permissions modifier acces cacher page chiffre affaires",
 a:"Outils › « Gestion des comptes… » (administrateur) : rôle (Administrateur, Employé, Lecture seule) et pages autorisées, DigiClient et DigiStock séparés. « Modifier les accès… » les change à tout moment.",
 s:["Outils › « Gestion des comptes… » › Nouveau compte : nom, mot de passe provisoire, rôle, pages cochées.","Pour changer plus tard : double-clic sur le compte (« Modifier les accès… »).","Les nouveaux droits s'appliquent dès la synchronisation suivante."],
 p:"Outils › Gestion des comptes (administrateur)",
 img:"dlg_nouveau_compte",
 n:"On ne peut pas retirer son propre rôle d'administrateur, et il reste toujours au moins un administrateur.",
 q:"Cacher le CA à un employé ?",
 ic:"i-lock",
 b:["Outils › « Gestion des comptes… »","Double-clic sur son compte","Décochez « Chiffre d'affaires »"]},
{id:"as-mdp",
 cat:"Réseau & comptes",
 t:"Mot de passe oublié",
 k:"mot de passe oublie perdu reinitialiser numero de secours bloque connexion",
 a:"Employé : l'administrateur ouvre Gestion des comptes › « Réinitialiser le mot de passe ». Administrateur : écran de connexion › « Mot de passe oublié ? » avec votre numéro de secours, sur le poste principal.",
 s:["Écran de connexion › « Mot de passe oublié ? ».","Tapez le numéro de secours choisi à la création du compte.","Choisissez un nouveau mot de passe."],
 p:"Écran de connexion",
 n:"Numéro de secours perdu aussi : contactez l'assistance au 06 78 65 13 59 depuis le poste principal."},
{id:"as-pas-ouvre",
 cat:"Réseau & comptes",
 t:"DigiGestion ne s'ouvre pas ou ne trouve pas le poste principal",
 k:"ne s ouvre pas demarre pas plante bloque ecran blanc ouvre pas lancer erreur connexion poste principal introuvable ne repond pas",
 a:"Vérifiez d'abord que le poste principal est allumé avec DigiGestion ouvert, et que les deux PC sont sur le même réseau. L'écran de connexion d'un poste secondaire a un bouton « Adresse du poste principal… » pour corriger l'adresse et tester la connexion.",
 s:["Sur le poste principal : DigiGestion doit être ouvert. Son adresse est dans Paramètres › Réseau.","Sur le poste secondaire : écran de connexion › « Adresse du poste principal… » › « Tester la connexion ».","Toujours bloqué ? Contactez l'assistance au 06 78 65 13 59 (WhatsApp)."],
 p:"Écran de connexion",
 n:"Un poste secondaire s'ouvre quand même hors ligne pour un compte déjà connecté sur ce poste dans les 30 derniers jours."},
{id:"as-sauvegarde",
 cat:"Sauvegardes",
 t:"Sauvegarder et restaurer mes données",
 k:"sauvegarde sauvegarder restaurer restauration copie securite cle usb perte donnees ctrl+s zip",
 a:"DigiGestion sauvegarde tout seul chaque matin et à la fermeture, DigiClient et DigiStock dans le même fichier. En plus : copie automatique sur clé USB et sur Google Drive. Restaurer remet les deux modules à la même date, sur le poste principal.",
 s:["Fichier › « Sauvegarder la base » (Ctrl+S) ou « Sauvegarder vers… ».","Paramètres › Sauvegarde : choisissez une fois le dossier sur la clé USB et/ou dans Google Drive ; les copies se font ensuite toutes seules.","Pour revenir en arrière : Fichier › « Restaurer une sauvegarde… » sur le poste principal."],
 p:"Fichier › Sauvegarder / Restaurer",
 n:"Avant de restaurer, DigiGestion garde une copie complète de l'état actuel. Les postes secondaires proposent ensuite de reprendre les données restaurées."},
{id:"as-drive",
 cat:"Sauvegardes",
 t:"Sauvegarde automatique sur Google Drive",
 k:"google drive cloud internet sauvegarde en ligne copie drive panne ordinateur vol perte pc gmail",
 a:"Avec l'application gratuite « Google Drive pour ordinateur », DigiGestion dépose chaque jour une copie vérifiée de vos données dans un dossier de votre Drive. Si le PC tombe en panne ou est volé, rien n'est perdu.",
 s:["Installez « Google Drive pour ordinateur » et connectez votre compte Google (un lecteur G:\\Mon Drive apparaît).","Outils › Paramètres › Sauvegarde › « Choisir le dossier dans Google Drive… » (ex. G:\\Mon Drive\\Sauvegardes DigiGestion).","Cochez la copie automatique, réglez « Copier tous les » (1 jour) et « Copies conservées » (30), puis Enregistrer."],
 p:"Outils › Paramètres › Sauvegarde",
 img:"dlg_sauvegarde_drive",
 n:"Copie immédiate : Fichier › « Copier maintenant sur Google Drive ». À activer sur le poste principal. Seuls les fichiers « digi_drive_… » sont touchés, jamais vos autres fichiers.",
 q:"Mes données sur Google Drive ?",
 ic:"i-save",
 b:["Installez « Google Drive pour ordinateur »","Paramètres › Sauvegarde › Google Drive","Choisissez un dossier : c'est automatique"]},
{id:"as-restaurer-comptes",
 cat:"Sauvegardes",
 t:"Restaurer les données d'un autre PC sans perdre mes comptes",
 k:"restaurer restauration autre ordinateur nouveau pc changer pc garder comptes mots de passe utilisateurs",
 a:"Dans « Restaurer une sauvegarde », la case « Garder les comptes de ce poste » (cochée par défaut) reprend clients, opérations, tarifs et stock d'une sauvegarde, sans prendre ses noms d'utilisateur et mots de passe.",
 s:["Sur le poste principal : Fichier › « Restaurer une sauvegarde… ».","Choisissez le fichier de sauvegarde (.zip).","Laissez « Garder les comptes de ce poste » cochée, puis confirmez."],
 p:"Fichier › Restaurer une sauvegarde",
 n:"Avant de restaurer, DigiGestion garde une copie complète de l'état actuel. Décochez la case pour reprendre aussi les comptes de la sauvegarde."},
{id:"as-export",
 cat:"Sauvegardes",
 t:"Récupérer toutes mes données dans Excel",
 k:"export exporter excel toutes les donnees recuperer fichier arreter quitter",
 a:"Fichier › « Exporter toutes les données… » : clients, opérations, échéancier, tarifs dans un seul fichier Excel lisible sans le logiciel.",
 s:["Fichier › « Exporter toutes les données… » › choisissez où l'enregistrer."],
 p:"DigiClient › Fichier"},
{id:"as-journal",
 cat:"Sauvegardes",
 t:"Savoir qui a modifié ou supprimé une opération",
 k:"journal modifications qui a modifie supprime historique trace erreur",
 a:"Outils › « Journal des modifications… » : chaque création, modification et suppression, avec la date et le détail. Le contenu d'une opération supprimée reste lisible.",
 s:["Outils › « Journal des modifications… ».","Filtrez par client, action ou contenu."],
 p:"DigiClient › Outils",
 img:"dlg_journal"},
{id:"as-design",
 cat:"Confort & affichage",
 t:"Où sont passés les boutons ? (nouveau design)",
 k:"bouton disparu ou est modifier supprimer plus menu actions ligne nouveau design interface",
 a:"Seules les actions de tous les jours restent visibles. Les actions sur une ligne (Modifier, Imprimer le BL, Supprimer…) apparaissent quand vous cliquez sur la ligne. Le reste est dans le bouton « Plus ».",
 s:["Cliquez sur une ligne du tableau : ses boutons apparaissent en bas.","Bouton « Plus » : bon de retour, devis, relevé, historique, livrer des bons de commande…","Les menus Fichier, Outils et Aide sont toujours en haut."],
 p:"Bas de chaque page",
 img:"dc_fiche",
 q:"Où est le bouton Supprimer ?",
 ic:"i-search",
 b:["Cliquez d'abord sur la ligne","Ses boutons apparaissent en bas","Le reste est dans « Plus »"]},
{id:"as-instantane",
 cat:"Confort & affichage",
 t:"Passer de DigiClient à DigiStock sans attendre",
 k:"lent lenteur attendre chargement passer digistock digiclient rapide accueil instantane",
 a:"Depuis la 1.18.5, après le mot de passe, « Chargement de Digi… » s'affiche quelques secondes : les deux modules sont chargés une fois pour toutes. Ensuite, passer de l'un à l'autre par l'accueil est immédiat.",
 s:["Connectez-vous : patientez pendant « Chargement de Digi… ».","« Retour à l'accueil » (Ctrl+R) puis l'autre module : il s'ouvre tout de suite."],
 p:"Écran d'accueil"},
{id:"as-menu",
 cat:"Confort & affichage",
 t:"Avoir plus de place pour les tableaux",
 k:"menu gauche ranger cacher place ecran petit portable icones ☰ plein ecran f11",
 a:"Le bouton ☰ en haut à gauche range le menu : il ne reste qu'une colonne d'icônes. F11 passe en plein écran. Les deux choix sont retenus.",
 s:["Cliquez sur ☰ à côté du titre de la page.","F11 pour le plein écran."],
 p:"En haut à gauche de chaque page",
 n:"Depuis la 1.18.5, DigiClient et DigiStock sont chargés une fois après le mot de passe : passer de l'un à l'autre est immédiat."},
{id:"as-calendrier",
 cat:"Confort & affichage",
 t:"Saisir une date plus vite",
 k:"date calendrier f4 saisir date clavier",
 a:"Chaque champ de date ouvre le calendrier : clic dans le champ, sur l'icône, ou F4. Vous pouvez aussi taper la date au clavier.",
 s:["Cliquez dans le champ ou appuyez sur F4.","Ou tapez directement 09/10/2026."],
 p:"Tous les champs de date"},
{id:"as-theme",
 cat:"Confort & affichage",
 t:"Thème sombre, logo et fond d'écran",
 k:"theme sombre clair couleur logo fond ecran accueil personnaliser",
 a:"Paramètres › Affichage : thème clair, sombre ou celui de Windows, fond d'écran et logo de l'écran d'accueil. Le même logo peut s'imprimer sur les documents (Paramètres › Entreprise).",
 s:["Outils › Paramètres… › Affichage."],
 p:"Outils › Paramètres",
 img:"bienvenue"},
{id:"as-licence",
 cat:"Confort & affichage",
 t:"Obtenir ou renouveler ma licence",
 k:"licence obtenir renouveler expiration expire essai acheter abonnement code machine",
 a:"Au premier lancement, DigiGestion affiche un code machine. Envoyez-le par WhatsApp au 06 78 65 13 59 ou à digiclientstock@gmail.com : vous recevez un fichier de licence à charger. La date d'expiration s'affiche en haut à droite du logiciel.",
 s:["Copiez le code machine (« Copier le code machine »).","Envoyez-le avec la formule souhaitée (essai, mensuelle, 3 mois, annuelle, permanente).","« Charger le fichier de licence (.lic)… »."],
 p:"Fenêtre de licence",
 img:"dlg_licence",
 n:"Vos données ne sont jamais touchées par une licence expirée ou renouvelée."}
];
/* GUIDE DE DIGIGESTION 1.35.0 pour l'assistant (généré depuis app/guide_texte.py des sources,
   une fiche par rubrique / sous-rubrique ; cat « Guide », pas de carte). Ne pas modifier à la main. */
window.DIGI_KB = (window.DIGI_KB || []).concat([
{id:"guide-1",cat:"Guide",t:"Bienvenue",k:"guide",a:"DigiGestion est un logiciel de gestion des clients et du stock, fait au Maroc, qui fonctionne sans internet sur un ou plusieurs ordinateurs. Il contient deux modules, dans un seul programme : Les deux modules sont reliés : un BL fait dans DigiClient retire la marchandise du stock dans DigiStock ; un bon de retour la remet. Contact et assistance : Aide > Contact et assistance (téléphone et e-mail).",p:"Aide › Guide de DigiGestion (F1)",s:["DigiClient : clients, bons de livraison (BL), paiements, chèques et effets, échéancier, tarifs, devis et bons de commande, chiffre d'affaires, statistiques.", "DigiStock : stock par dépôt ou magasin, mouvements (entrées, sorties, casse), transferts, inventaire, comptage, fournisseurs et achats."]},
{id:"guide-2",cat:"Guide",t:"Bienvenue — Comment lire ce guide",k:"guide",a:"À gauche : les rubriques. En haut : la recherche (tapez un mot, par exemple « impayé » ou « inventaire »).",p:"Aide › Guide de DigiGestion (F1)",s:["Les chemins s'écrivent ainsi : Outils > Paramètres > Sauvegarde = cliquer sur « Outils » en haut, puis « Paramètres », puis l'onglet « Sauvegarde »."]},
{id:"guide-3",cat:"Guide",t:"Démarrer DigiGestion — Ouverture",k:"guide",a:"1. Double-clic sur l'icône DigiGestion (le « D » blanc sur fond turquoise). 2. La première fois : la fenêtre de licence (envoyer le code machine affiché pour recevoir la licence), puis le choix du poste (poste principal ou poste qui se connecte au principal), puis la création du compte administrateur avec un numéro de secours (6 chiffres ou plus, à choisir soi-même). 3. Ensuite, à chaque ouverture : nom d'utilisateur et mot de passe. 4. L'écran d'accueil propose DigiClient ou DigiStock (seulement les modules autorisés au compte).",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-4",cat:"Guide",t:"Démarrer DigiGestion — Écran d'accueil (choix du module)",k:"guide",a:"Deux grandes cartes : DigiClient et DigiStock.",p:"Aide › Guide de DigiGestion (F1)",s:["Un bandeau en haut annonce les nouvelles versions et le téléchargement de la mise à jour.", "Un seul DigiGestion peut être ouvert à la fois : le relancer ramène la fenêtre déjà ouverte."]},
{id:"guide-5",cat:"Guide",t:"Démarrer DigiGestion — Se déplacer",k:"guide",a:"Barre de gauche : une ligne par page. Le bouton ☰ en haut la range (il ne reste que les icônes) pour donner plus de place aux tableaux.",p:"Aide › Guide de DigiGestion (F1)",s:["En haut de chaque page : son nom et une phrase qui dit à quoi elle sert.", "« Retour à l'accueil » (en bas à gauche, ou Ctrl+R) : revient au choix DigiClient / DigiStock sans fermer le logiciel.", "La croix rouge (ou Fichier > Quitter, Ctrl+Q) ferme tout DigiGestion, avec la sauvegarde de fermeture.", "F11 : plein écran ou non.", "L'année de travail se choisit en bas de la barre de gauche (voir la rubrique « Année de travail »)."]},
{id:"guide-6",cat:"Guide",t:"Démarrer DigiGestion — Les menus du haut",k:"guide",a:"Fichier : ouvre une fenêtre à onglets — Sauvegarde, Importer, Exporter — et les boutons Retour à l'accueil et Quitter.",p:"Aide › Guide de DigiGestion (F1)",s:["Outils : ouvre une fenêtre à onglets — Données, Articles, Réseau et comptes, Comptabilité, Scan (DigiClient) ; Articles, Dépôts et pertes, Réseau et comptes (DigiStock) — et le bouton Paramètres.", "Aide : Guide de DigiGestion (F1), Ouvrir la démonstration…, Contact et assistance, À propos.", "Dans les fenêtres Fichier et Outils, chaque bouton a une phrase qui explique ce qu'il fait. Un bouton grisé n'est pas permis au compte connecté."]},
{id:"guide-7",cat:"Guide",t:"Démarrer DigiGestion — Raccourcis clavier",k:"guide",a:"Ctrl+S : sauvegarder (DigiClient et DigiStock ensemble).",p:"Aide › Guide de DigiGestion (F1)",s:["Ctrl+E : exporter le tableau affiché vers Excel.", "Ctrl+R : retour à l'accueil. Ctrl+Q : quitter.", "F1 : ce guide. F11 : plein écran. F4 dans une case de date : ouvre le calendrier."]},
{id:"guide-8",cat:"Guide",t:"Démarrer DigiGestion — Essayer avec des données d'exemple (démonstration)",k:"guide",a:"Ouvre DigiGestion sur une entreprise fictive déjà remplie : clients, BL, chèques, impayés, stock, fournisseurs, devis. Sans licence, sans compte à créer.",p:"Aide › Guide de DigiGestion (F1)",s:["Trois façons : bouton « Essayer avec des données d'exemple » de la fenêtre de licence ; menu Démarrer > DigiGestion - Démonstration ; Aide > Ouvrir la démonstration….", "« Que voulez-vous apprendre ? » : six visites guidées (bons de livraison, paiements et chèques, clients, prix, stock, devis), sur l'accueil et en bas de chaque module. Une bulle montre où cliquer ; « Le faire pour moi » fait l'étape. Chaque visite se rejoue autant de fois qu'on veut.", "Mode libre : boutons DigiClient et DigiStock de l'accueil, ou « Arrêter » pendant une visite.", "Tout peut être essayé (créer, modifier, supprimer, imprimer) : tout est effacé à la fermeture. Les vraies données ne sont jamais touchées, et les deux peuvent être ouverts en même temps.", "Fermés dans la démonstration : sauvegarder ailleurs, restaurer, poste secondaire, scan par téléphone."]},
{id:"guide-9",cat:"Guide",t:"Notions de base — Solde client et Instance",k:"guide",a:"Chaque client a deux montants :",p:"Aide › Guide de DigiGestion (F1)",s:["Solde client : ce que le client doit. Un chèque ou un effet est déduit dès qu'il est remis, même pas encore encaissé.", "Instance : ce qui reste réellement à encaisser. Un chèque ou un effet n'est déduit qu'une fois encaissé par la banque.", "Un chèque ou effet revenu impayé annule sa déduction sur les deux.", "Exemple : BL de 10 000 DH, chèque de 10 000 DH remis à échéance du mois prochain : Solde = 0, Instance = 10 000 jusqu'à l'encaissement."]},
{id:"guide-10",cat:"Guide",t:"Notions de base — Les types d'opération (fiche client)",k:"guide",a:"Livraison : une ligne de BL (un article). Se saisit avec « Nouveau bon de livraison ».",p:"Aide › Guide de DigiGestion (F1)",s:["Paiement : argent remis par le client (espèce, versement espèce, virement, chèque, effet). Un chèque ou effet à une date future est « En attente ».", "Encaissement : le chèque ou effet « En attente » a été payé par la banque. On le choisit dans la liste, les informations se remplissent seules.", "Impayé : le chèque ou effet est revenu impayé.", "Avoir financier : une somme retirée de ce que doit le client (geste commercial, erreur de prix).", "Avoir marchandise : le client rend de la marchandise (le plus simple : « Nouveau bon de retour »). Avec « Retour vers », elle revient dans le stock.", "BL annulé : un BL dont le client s'est désisté (« Annuler ce BL ») ; il garde son numéro mais ne compte plus nulle part."]},
{id:"guide-11",cat:"Guide",t:"Notions de base — Numéros",k:"guide",a:"BL : année sur 2 chiffres + compteur sur 5 chiffres, donnés tout seuls (2600001, 2600002… puis 2700001 en 2027). Le numéro de facture = le numéro de BL.",p:"Aide › Guide de DigiGestion (F1)",s:["Devis : D-2026-0001. Bon de commande : BC-2026-0001. Bon de retour : R-2026-0001. Transfert : T-XXXXXX.", "Un devis ou un bon de commande ne prend jamais de numéro de BL."]},
{id:"guide-12",cat:"Guide",t:"Notions de base — Année de travail",k:"guide",a:"En bas de la barre de gauche. Par défaut : l'année en cours (change seule au 1er janvier, même si DigiGestion reste ouvert la nuit).",p:"Aide › Guide de DigiGestion (F1)",s:["Fiche client, chiffre d'affaires, statistiques, devis, mouvements et achats n'affichent que cette année.", "Ce qu'un client doit au 31 décembre est reporté : la fiche commence par « Report au 01/01 ».", "Sous le report : « Encore à suivre d'avant le 01/01 » (impayés, chèques et effets en attente). « voir les lignes » les affiche, en élargissant la période.", "Pour revoir une année passée : la choisir dans la liste (ex. 2026).", "Les chèques et effets pas encore encaissés restent dans l'échéancier quelle que soit leur année.", "Pour voir plusieurs années : « Toutes les années », ou cocher « Filtrer par période ». Rien n'est jamais effacé : c'est un filtre."]},
{id:"guide-13",cat:"Guide",t:"Notions de base — Saisir des nombres et des dates",k:"guide",a:"Une case à 0,00 se vide quand on clique dedans : on tape directement. Laissée vide, elle revient à 0,00.",p:"Aide › Guide de DigiGestion (F1)",s:["Virgule ou point : « 12,5 » et « 12.5 » donnent 12,50.", "Dates au clavier : les « / » se mettent tout seuls (31 → 31/, 12 → 31/12/, puis 2026). Ou clic dans la case / F4 : calendrier.", "Les prix sont TTC. La TVA (20 % par défaut) se règle dans Paramètres > Entreprise."]},
{id:"guide-14",cat:"Guide",t:"Notions de base — Tableaux",k:"guide",a:"Clic sur un en-tête : trie la colonne.",p:"Aide › Guide de DigiGestion (F1)",s:["Clic droit sur un en-tête : choisir les colonnes affichées, ajuster les largeurs, revenir à l'affichage d'origine, exporter ce tableau vers Excel.", "Glisser un en-tête déplace la colonne ; tout est retenu sur ce poste."]},
{id:"guide-15",cat:"Guide",t:"Notions de base — Douchette (codes-barres)",k:"guide",a:"Dans le BL, le bon de retour, le devis, les mouvements, les achats, les transferts, l'historique et la recherche du stock : scanner un code-barres met directement l'article.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-16",cat:"Guide",t:"DigiClient — Accueil",k:"guide",a:"Le résumé de l'activité :",p:"Aide › Guide de DigiGestion (F1)",s:["Cartes : « CA ce mois-ci », « Solde total dû », « Impayés en cours », « Échéances 7 jours », « Devis / commandes en attente », « Sans suite (cette année) ».", "Les cartes « Impayés en cours » et « Échéances 7 jours » se cliquent : elles ouvrent l'Échéancier avec les titres concernés surlignés.", "Les cartes « en attente » et « sans suite » ouvrent la fenêtre « En attente et sans suite ».", "En bas de la fenêtre : alertes (chèques en retard, copie de sauvegarde en retard, synchronisation). « ⚠ N chèque(s) en retard » se clique."]},
{id:"guide-17",cat:"Guide",t:"DigiClient — Clients",k:"guide",a:"La liste de tous les clients avec ce que chacun doit (solde, instance).",p:"Aide › Guide de DigiGestion (F1)",s:["Double-clic sur un client : ouvre sa fiche.", "Boutons : Nouveau client, Modifier, Archiver, Supprimer. Dans « Plus » : Exporter, Importer.", "Fiche d'un client : nom, code client, téléphone, ville, adresse, commercial, ICE, IF (identifiant fiscal), solde et instance de départ (avant DigiGestion).", "Archiver : le client disparaît des listes mais tout son historique est gardé. En mode comptable, un client qui a des BL ne se supprime pas : l'archiver."]},
{id:"guide-18",cat:"Guide",t:"DigiClient — Fiche client",k:"guide",a:"L'historique d'un client : livraisons, paiements, chèques, impayés.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-19",cat:"Guide",t:"DigiClient — Fiche client — En haut",k:"guide",a:"Solde client, Instance, Total impayé (en rouge s'il y en a). Sous Total impayé, les liens « N chèque(s) / effet(s) impayé(s) » surlignent les lignes concernées.",p:"Aide › Guide de DigiGestion (F1)",s:["« Trier par » : date, ou échéance."]},
{id:"guide-20",cat:"Guide",t:"DigiClient — Fiche client — Boutons de tous les jours",k:"guide",a:"Nouveau bon de livraison : en-tête (client, date, n° BL donné tout seul, type de livraison, source par défaut) puis une ligne par article (article, quantité en m ou u., prix proposé = prix spécial du client sinon prix de base, remise, activité, source). Un seul « Enregistrer » crée tout le BL. La touche Entrée ne valide jamais le bon.",p:"Aide › Guide de DigiGestion (F1)",s:["Nouveaux paiements : plusieurs chèques / paiements d'un client en une fois (une ligne par chèque, total affiché).", "Nouvelle opération : une seule opération (paiement, encaissement, impayé, avoir). Pour un chèque ou un effet déjà enregistré, taper son numéro puis Entrée : le montant, le mode et l'échéance se remplissent tout seuls.", "Scanner (administrateur) : scan d'un chèque, d'un effet ou d'un BL avec le téléphone (voir « Scan par téléphone »).", "Plus : Nouveau bon de retour, Nouveau devis…, Nouveau bon de commande…, Livrer des bons de commande…, Voir les devis et commandes du client, Imprimer le relevé, Historique, Documents scannés…, Revenir à la liste des clients."]},
{id:"guide-21",cat:"Guide",t:"DigiClient — Fiche client — Quand on choisit une ligne",k:"guide",a:"Modifier : change seulement LA ligne choisie.",p:"Aide › Guide de DigiGestion (F1)",s:["Supprimer : supprime la ligne (refusé en mode comptable pour un BL : utiliser « Annuler ce BL »).", "Menu « Bon de livraison ▾ » (ligne d'un BL) : Modifier le BL complet, Imprimer le BL, Imprimer la facture, Annuler ce BL / Rétablir ce BL.", "Menu « Bon de retour ▾ » (ligne d'un bon de retour).", "Menu « Chèque impayé ▾ » / « Effet impayé ▾ » (ligne Impayé) : Représenter ce chèque, Marquer réglé…, et sur les anciens impayés seulement : Ajouter le paiement manquant….", "Cliquer sur un encaissement surligne la ligne où ce chèque a été remis (et inversement)."]},
{id:"guide-22",cat:"Guide",t:"DigiClient — Fiche client — Colonne Statut des impayés",k:"guide",a:"« ✓ Réglé » : entièrement payé. « Reste X DH » : acompte reçu. « ⚠ Réglé sans paiement » : marqué réglé avant la 1.26.2 sans l'argent reçu (corriger avec « Ajouter le paiement manquant… »). Vide : rien reçu.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-23",cat:"Guide",t:"DigiClient — Opérations",k:"guide",a:"Toutes les opérations de tous les clients, jour par jour. Pratique pour retrouver une saisie.",p:"Aide › Guide de DigiGestion (F1)",s:["Boutons : Nouveau bon de livraison, Nouveaux paiements, Nouvelle opération ; sur une ligne : Modifier, Imprimer le BL, Imprimer la facture, Supprimer, Ouvrir la fiche client.", "En bas : un total par type d'opération du jour (Total livré, Total payé, Total encaissé, Total impayé, avoirs), seulement s'il y en a."]},
{id:"guide-24",cat:"Guide",t:"DigiClient — Échéancier",k:"guide",a:"Tous les chèques et effets avec leur échéance. Vues : « À encaisser (en attente) », « Impayés », « Encaissés », « Tous ».",p:"Aide › Guide de DigiGestion (F1)",s:["En rouge : en retard ; en orange : bientôt.", "Filtre « Du … au … » sur l'échéance, recherche.", "Sur un titre « En attente » : « Encaisser… » (date, puis « Encaissé » ou « Revenu impayé ») — l'opération est enregistrée dans la fiche du client.", "Sur un impayé : « Marquer réglé ».", "« Ouvrir la fiche du client »."]},
{id:"guide-25",cat:"Guide",t:"DigiClient — Chiffre d'affaires",k:"guide",a:"Combien vous avez vendu, sur la période choisie, avec filtres (client, ville, commercial, activité).",p:"Aide › Guide de DigiGestion (F1)",s:["Un chiffre en grand : celui des filtres choisis. Cocher des clients affiche leur total ; « Détail » montre la répartition par commercial et par activité. Imprimer : dans « Plus »."]},
{id:"guide-26",cat:"Guide",t:"DigiClient — Statistiques",k:"guide",a:"Par client : chiffre d'affaires, encaissé, délai de paiement (de la livraison à l'encaissement), impayés, note /100 (meilleur client sur 3 critères : montant encaissé, délai de paiement, impayés).",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-27",cat:"Guide",t:"DigiClient — Tarifs",k:"guide",a:"Prix de base de chaque article et prix spéciaux accordés à certains clients.",p:"Aide › Guide de DigiGestion (F1)",s:["Double-clic sur un prix pour le modifier (enregistré tout de suite). Case vidée ou 0 = pas de prix.", "Importer des tarifs… (aussi dans Fichier > Importer), Exporter, Imprimer.", "Le prix proposé dans un BL : prix spécial du client, sinon prix de base. Un prix tapé à la main n'est jamais écrasé, et les anciennes opérations ne changent jamais."]},
{id:"guide-28",cat:"Guide",t:"DigiClient — Devis et commandes",k:"guide",a:"Nouveau devis, Nouveau bon de commande : client, articles, quantités, prix, date de validité ou de livraison prévue, notes.",p:"Aide › Guide de DigiGestion (F1)",s:["Un devis ou une commande ne change ni le solde ni le stock.", "« Devis accepté → bon de commande ».", "« Transformer en bon de livraison » : choisir ce qui part (tout, ou une partie : livraison partielle). Le bon de commande passe « Partiellement livrée » puis « Livrée ». Plusieurs bons de commande d'un même client peuvent faire un seul BL.", "« Changer le statut » (En attente, Accepté, Refusé, Annulée…), Imprimer.", "« En attente et sans suite… » : trois onglets — En attente (toutes années, « depuis X jours »), Sans suite (refusés, annulés), BL annulés (avec « Rétablir ce BL »).", "Filtre « À traiter » : les documents en attente, toutes années."]},
{id:"guide-29",cat:"Guide",t:"DigiClient et DigiStock — Articles",k:"guide",a:"Page commune aux deux modules : modifié ici, changé partout.",p:"Aide › Guide de DigiGestion (F1)",s:["Une ligne par article : nom, catégorie (= activité), unité, stock total et par source, prix de base, prix spéciaux, seuil, prix de revient, code-barres. En rouge : rupture ; en orange : sous le seuil.", "Filtres : recherche (nom ou code-barres), catégorie, source, Afficher (en stock, en rupture, sous le seuil, sans source, archivés).", "Unité : toutes les unités sont proposées (pièce, set, paire, lot, douzaine, kilo, gramme, tonne, litre, mètre, m², paquet, boîte, carton, palette, sac, rouleau…) ; tapez quelques lettres pour chercher, ou écrivez la vôtre. Chaque article a la sienne. Sur un article déjà utilisé, un changement d'unité ne convertit pas les quantités.", "Nouvel article… : nom, catégorie, unité, prix, et OBLIGATOIREMENT la ou les sources (dépôts) où le mettre ; quantité de départ facultative.", "Modifier… (ou double-clic) : tout se modifie. Un nom déjà pris propose de fusionner. Chaque changement de quantité devient un « Ajustement inventaire » à la date choisie.", "Archiver : l'article disparaît partout, son historique est gardé ; « Réactiver » le remet. Supprimer : seulement un article sans aucun historique."]},
{id:"guide-30",cat:"Guide",t:"DigiClient — Informations",k:"guide",a:"Clients : clients qui ne commandent plus (à relancer), clients à risque, concentration du chiffre d'affaires.",p:"Aide › Guide de DigiGestion (F1)",s:["Articles et stock : articles qui marchent, stock qui dort (argent immobilisé), marge par article.", "Tendances : saisonnalité, chiffre d'affaires mois par mois comparé à l'an dernier."]},
{id:"guide-31",cat:"Guide",t:"DigiStock — Stock",k:"guide",a:"Ce qu'il reste de chaque article, dans chaque dépôt ou magasin. Recherche (douchette possible).",p:"Aide › Guide de DigiGestion (F1)",s:["Colonne « Défectueux » : les pièces cassées ou abîmées du même dépôt, à part de la quantité en bon état. Elles ne sont pas vendables et ne comptent pas dans la valeur du stock.", "« Pièces défectueuses… » : des pièces du stock sont abîmées, ajouter des pièces déjà défectueuses, remettre en vente (réparées), sortir (jetées, rendues au fournisseur, vendues en l'état)."]},
{id:"guide-32",cat:"Guide",t:"DigiStock — Mouvements",k:"guide",a:"Les entrées et sorties : arrivage, sortie, Casse/Perte (motif obligatoire : Cassé, Abîmé, Périmé, Volé, Autre), ajustement.",p:"Aide › Guide de DigiGestion (F1)",s:["La date se tape ou se choisit dans le calendrier ; elle reste remplie pour saisir plusieurs mouvements du même jour.", "Filtres : article, dépôt, période, type (Entrées, Sorties, Casse/Perte, Ajustements inventaire, Pièces défectueuses).", "Les mouvements créés par les BL de DigiClient sont protégés : on les change depuis la fiche client."]},
{id:"guide-33",cat:"Guide",t:"DigiStock — Transferts",k:"guide",a:"Déplacer de la marchandise d'un dépôt à un autre en une fois (sortie du départ + entrée à l'arrivée, numéro T-…). « Supprimer le transfert » remet tout comme avant.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-34",cat:"Guide",t:"DigiStock — Réapprovisionnement",k:"guide",a:"Les articles passés sous leur seuil : il est temps d'en racheter. Le seuil se règle dans la fiche de l'article.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-35",cat:"Guide",t:"DigiStock — Inventaire",k:"guide",a:"« Inventaire au [date] » : la quantité de chaque article à la fin de ce jour, son prix de revient, sa valeur (quantité × prix de revient), et le total.",p:"Aide › Guide de DigiGestion (F1)",s:["Double-clic sur un prix de revient pour le modifier. Un article sans prix de revient est marqué « — » et signalé.", "« Aperçu / Imprimer », export Excel. Les articles à 0 n'apparaissent pas à l'impression."]},
{id:"guide-36",cat:"Guide",t:"DigiStock — Comptage",k:"guide",a:"On compte ce qu'il y a réellement en rayon ; DigiStock calcule l'écart et corrige le stock (« Enregistrer l'inventaire »). La quantité défectueuse se compte à part.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-37",cat:"Guide",t:"DigiStock — Fournisseurs",k:"guide",a:"Une période en haut pour toutes les vues :",p:"Aide › Guide de DigiGestion (F1)",s:["Fournisseurs : achats, règlements, solde dû, chèques / effets pas encore débités, dernier achat.", "Achats : « Nouvel achat… » (un article) ou « Achat de plusieurs articles (facture)… », avec le règlement du jour si on veut. Un nouveau fournisseur se crée seulement dans la vue Fournisseurs (« Nouveau fournisseur… »).", "Acheter un nouvel article (pas encore dans DigiGestion) : Achats > « Acheter un nouvel article… » (ou « Nouvel article… » dans la facture de plusieurs articles). Une seule fenêtre : nom, activité, unité, prix d'achat (devient le prix de revient), prix de vente, seuil, code-barres, et la quantité achetée dans chaque dépôt (coché avec 0 = présent sans quantité). L'article est créé partout (DigiClient et DigiStock) et l'achat enregistré : il est tout de suite utilisable.", "Règlements : « Nouveau règlement » (espèces, chèque, effet, virement). « Marquer débité / non débité » quand le chèque est passé à la banque.", "Fiche fournisseur : relevé de compte, ce qu'on lui achète, impression. Fiche : téléphone, e-mail, adresse, ICE, IF, solde de départ.", "Chiffre d'affaires : achats par fournisseur et par mois."]},
{id:"guide-38",cat:"Guide",t:"DigiStock — Historique article",k:"guide",a:"Pour un article (et un dépôt ou tous) sur une période : stock au début, entrées, sorties, stock à la fin, détail ligne par ligne.",p:"Aide › Guide de DigiGestion (F1)",s:["Prix d'achat : moyen, premier, dernier, plus bas, plus haut ; « Utiliser comme prix de revient »."]},
{id:"guide-39",cat:"Guide",t:"Fenêtre Fichier — Onglet Sauvegarde",k:"guide",a:"Sauvegarder la base (Ctrl+S) : une sauvegarde immédiate de DigiClient ET DigiStock dans un seul .zip.",p:"Aide › Guide de DigiGestion (F1)",s:["Sauvegarder vers… : à l'endroit choisi (administrateur).", "Copier maintenant sur la clé USB, et Copier maintenant sur Google Drive : copie immédiate (sinon elle se fait toute seule, voir « Sauvegardes »).", "Ouvrir le dossier des sauvegardes (DigiClient, administrateur).", "Restaurer une sauvegarde… : remet les deux modules à la date de la sauvegarde. Une copie de l'état actuel est faite avant. Se fait sur le poste principal, par l'administrateur. Case « Garder les comptes de ce poste »."]},
{id:"guide-40",cat:"Guide",t:"Fenêtre Fichier — Onglet Importer",k:"guide",a:"Reprendre les données d'un autre logiciel… : pour démarrer avec SON fichier Excel ou l'export de son ancien logiciel, sans le modifier (voir « Comment faire… »).",p:"Aide › Guide de DigiGestion (F1)",s:["DigiClient : Importer des clients…, Importer les échéances…, Importer des tarifs…, Importer la correspondance article/activité….", "DigiStock : Importer un stock initial… (fixe le stock de départ ; colonnes facultatives : Unité, Défectueux, Prix de revient, Seuil).", "Chaque écran d'import a « Télécharger un modèle… » : un fichier Excel avec les bonnes colonnes, des exemples et une feuille « Mode d'emploi ». Un aperçu montre ce qui va être fait avant d'importer."]},
{id:"guide-41",cat:"Guide",t:"Fenêtre Fichier — Onglet Exporter",k:"guide",a:"Exporter le tableau vers Excel… (Ctrl+E) : le tableau de la page affichée, tel qu'à l'écran.",p:"Aide › Guide de DigiGestion (F1)",s:["Exporter toutes les données… (DigiClient, administrateur) : un classeur avec tout.", "Export comptable du mois… (DigiClient, mode comptable activé)."]},
{id:"guide-42",cat:"Guide",t:"Fenêtre Fichier — En bas",k:"guide",a:"Retour à l'accueil, Quitter.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-43",cat:"Guide",t:"Fenêtre Outils — DigiClient",k:"guide",a:"Données : Contrôle des données…, Recalculer tous les soldes, Journal des modifications…, Clôture de période… (administrateur : verrouille des mois terminés ; chaque mois peut être rouvert seul).",p:"Aide › Guide de DigiGestion (F1)",s:["Articles : Renommer / fusionner un article…, Classer les opérations par activité….", "Réseau et comptes : Synchroniser maintenant…, Postes connectés…, Gestion des comptes… (administrateur), Modifier l'adresse du poste….", "Comptabilité : Mode comptable… (administrateur), Export comptable du mois….", "Scan : Scan par téléphone….", "Bouton Paramètres… en bas."]},
{id:"guide-44",cat:"Guide",t:"Fenêtre Outils — DigiStock",k:"guide",a:"Articles : Gérer les articles…, Imprimer des étiquettes code-barres… (planche A4 de 24 étiquettes, PDF), Renommer / fusionner un article…, Articles de la liste absents du stock….",p:"Aide › Guide de DigiGestion (F1)",s:["Dépôts et pertes : Gérer les dépôts…, Bilan des pertes (Casse/Perte)….", "Réseau et comptes : comme DigiClient.", "Bouton Paramètres… en bas."]},
{id:"guide-45",cat:"Guide",t:"Paramètres",k:"guide",a:"Outils > Paramètres… Onglets :",p:"Aide › Guide de DigiGestion (F1)",s:["Entreprise (administrateur) : nom, logo, TVA, pied de page des documents (RC, IF, ICE, adresse, téléphone), logo imprimé ou non.", "Listes : commerciaux, activités, types de livraison, articles (un par ligne).", "Affichage : thème clair / sombre / comme Windows, taille du texte, langue du logiciel (français, anglais ou arabe : propre à chaque ordinateur, au prochain démarrage), langue des documents imprimés, apparence de l'écran de bienvenue (logo, fond).", "Réseau (administrateur) : poste principal ou secondaire, adresse à saisir sur les autres postes.", "Sauvegarde : état des sauvegardes (pastilles vertes / rouges), copie automatique sur clé USB et sur Google Drive (l'administrateur choisit les dossiers).", "Un employé voit Listes, Affichage et Sauvegarde ; un compte en lecture seule : Affichage et Sauvegarde."]},
{id:"guide-46",cat:"Guide",t:"Sauvegardes",k:"guide",a:"Automatique : une sauvegarde chaque matin (30 gardées) et une à chaque fermeture. DigiClient et DigiStock sont toujours sauvegardés ensemble.",p:"Aide › Guide de DigiGestion (F1)",s:["Clé USB : réglée dans Paramètres > Sauvegarde ; la copie se fait toute seule dès que la clé est branchée (vérifié chaque minute), tous les 7 jours par défaut.", "Google Drive : installer « Google Drive pour ordinateur », puis Paramètres > Sauvegarde > « Choisir le dossier dans Google Drive… ». Copie tous les jours par défaut, 30 copies gardées.", "Où sont les données : C:\\ProgramData\\Digi (dossier caché : le taper dans la barre d'adresse de l'Explorateur). Les mises à jour et la désinstallation n'y touchent jamais."]},
{id:"guide-47",cat:"Guide",t:"Plusieurs ordinateurs (réseau)",k:"guide",a:"Un poste principal garde les données ; les autres postes (secondaires) s'y connectent par le réseau local (port 8091) ou par Tailscale entre deux réseaux différents.",p:"Aide › Guide de DigiGestion (F1)",s:["Synchronisation automatique toutes les 15 secondes. En bas : « ● Connecté au poste principal — à jour (heure) ».", "Poste principal éteint : un secondaire s'ouvre quand même (hors ligne) pour un compte déjà connecté sur ce poste dans les 30 derniers jours ; tout est envoyé au retour.", "Comptes : Outils > Gestion des comptes… (administrateur) : rôle (Administrateur, Employé, Lecture seule) et pages autorisées. « Modifier les accès… ».", "Mot de passe oublié : un employé → l'administrateur clique « Réinitialiser le mot de passe » ; l'administrateur → « Mot de passe oublié ? » sur l'écran de connexion du poste principal, avec le numéro de secours.", "Toujours mettre à jour le poste principal en premier."]},
{id:"guide-48",cat:"Guide",t:"Scan par téléphone",k:"guide",a:"Réservé à l'administrateur : un compte employé ou en lecture seule ne voit aucun bouton de scan, et rien ne part vers le téléphone quand il est connecté.",p:"Aide › Guide de DigiGestion (F1)",s:["Le téléphone sert de scanner pour les chèques, effets et BL. Le document arrive dans DigiClient : l'image à gauche, les champs remplis à droite. Rien n'est enregistré sans « Valider ».", "En orange : ce qui est à vérifier. Le client proposé est toujours expliqué ; s'il est inconnu, il faut le choisir.", "Mise en route (administrateur, une fois) : Outils > Scan par téléphone…, coller la clé DigiGestion, « Enregistrer », viser le QR code avec le téléphone, puis l'ajouter à l'écran d'accueil (icône « DigiGestion »).", "Scanner : fiche client > « Scanner », ou directement depuis le téléphone (choix du client possible sur le téléphone).", "Coût des scans : en bas de la fenêtre Scan par téléphone (aujourd'hui, ce mois, depuis le début, « Voir le détail… »).", "Le scan a besoin d'internet ; sans connexion, la saisie à la main marche toujours.", "Consultation sur le téléphone (lecture seule) : dans DigiGestion sur le téléphone, les onglets du bas. Résumé (le tableau de bord), Clients (recherche, puis la fiche du client : solde, instance, total impayé, opérations de l'année, les plus récentes en haut ; toucher une opération pour le détail) et Opérations (les opérations d'un jour, tous clients, avec les totaux).", "Statistiques sur le téléphone : Résumé, puis « Statistiques » en haut. Clients qui ne commandent plus, stock qui dort, clients à risque, ventes mois par mois, articles qui marchent, marge par article et poids des plus gros clients : les chiffres de l'onglet Informations. Toucher un client ouvre sa fiche.", "La consultation montre une copie envoyée par le PC à chaque ouverture de la page, puis toutes les 10 minutes (bouton « Actualiser » pour la redemander). Le téléphone garde la dernière copie : on la consulte même quand le PC est éteint (« Copie du …, PC éteint »). Rien n'est gardé en ligne et rien ne se modifie depuis le téléphone.", "Pour couper la consultation : Outils > Scan par téléphone…, décocher « Consultation sur le téléphone »."]},
{id:"guide-49",cat:"Guide",t:"Mode comptable et export comptable",k:"guide",a:"Outils > Mode comptable… (administrateur), désactivé par défaut, réglage de chaque poste.",p:"Aide › Guide de DigiGestion (F1)",s:["Activé : le n° de BL (= n° de facture) est donné par DigiGestion et ne se modifie plus ; un BL ne se supprime plus (« Annuler ce BL ») ; un client qui a des BL ne se supprime plus (« Archiver »).", "« Prochain numéro de BL » : pour continuer la numérotation d'anciennes factures.", "Aussi : ICE / IF de l'entreprise, achats saisis TTC ou HT, taux de TVA des achats, numéros de comptes.", "Export comptable du mois : fichier Excel en 5 onglets (Récap, Ventes, Encaissements, Achats et fournisseurs, Stock fin de mois), au même format pour tous les comptables."]},
{id:"guide-50",cat:"Guide",t:"Mises à jour et licence",k:"guide",a:"Au démarrage, DigiGestion regarde s'il existe une nouvelle version et la télécharge en arrière-plan (progression dans le bandeau de l'accueil et en bas de la fenêtre).",p:"Aide › Guide de DigiGestion (F1)",s:["Une fois prête : « Installer maintenant » ou « À la fermeture ». Windows demande l'autorisation : cliquer sur Oui. Les données ne sont jamais touchées.", "Un poste secondaire attend que le poste principal soit à jour.", "Licence : fenêtre de licence au démarrage si elle manque ou a expiré ; envoyer le code machine affiché à l'assistance."]},
{id:"guide-51",cat:"Guide",t:"Comment faire… — Démarrer avec les données de mon ancien logiciel ou de mon fichier Excel",k:"guide",a:"1. Fichier > Importer > Reprendre les données d'un autre logiciel…, puis « Choisir mon fichier… » (Excel, .ods, .csv, .txt). 2. DigiGestion trouve la ligne des titres et propose quelle colonne va où. Corriger dans les listes si besoin ; l'aperçu du bas montre le résultat. 3. « Vérifier et importer… » : l'écran d'import habituel montre les doublons et demande confirmation. Une sauvegarde est faite avant. 4. Recommencer dans l'ordre : clients, articles, prix spéciaux, chèques et effets, stock. Un même fichier peut avoir plusieurs feuilles.",p:"Aide › Guide de DigiGestion (F1)",s:["Une valeur illisible est laissée vide et signalée avec son numéro de ligne. Les lignes de total sont laissées de côté.", "Chèques : le solde de départ du client doit être celui d'AVANT les chèques repris, sinon ils sont déduits deux fois."]},
{id:"guide-52",cat:"Guide",t:"Comment faire… — Enregistrer une livraison",k:"guide",a:"Fiche client > Nouveau bon de livraison > une ligne par article > Enregistrer. Le stock baisse dans la source choisie.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-53",cat:"Guide",t:"Comment faire… — Imprimer un BL ou une facture",k:"guide",a:"Fiche client > choisir une ligne du BL > Bon de livraison ▾ > Imprimer le BL (ou Imprimer la facture). Dans l'aperçu : « Masquer à l'impression » (prix, TVA, logo…), zoom, « Enregistrer en PDF », « Imprimer ».",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-54",cat:"Guide",t:"Comment faire… — Enregistrer un chèque ou un effet reçu",k:"guide",a:"Fiche client > Nouveaux paiements (ou Nouvelle opération > Paiement) > mode Chèque ou Effet, numéro, montant, échéance. Il apparaît « En attente » dans l'Échéancier.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-55",cat:"Guide",t:"Comment faire… — Encaisser un chèque",k:"guide",a:"Échéancier > vue « À encaisser » > choisir le chèque > Encaisser… > date > Encaissé. (Ou fiche client > Nouvelle opération > Encaissement.)",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-56",cat:"Guide",t:"Comment faire… — Un chèque revient impayé",k:"guide",a:"Échéancier > choisir le chèque > Encaisser… > Revenu impayé (ou fiche client > Nouvelle opération > Impayé). Il compte dans « Total impayé ».",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-57",cat:"Guide",t:"Comment faire… — Le client redépose un chèque impayé",k:"guide",a:"Fiche client > choisir la ligne Impayé > Chèque impayé ▾ > Représenter ce chèque > date du dépôt. Il redevient « En attente ».",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-58",cat:"Guide",t:"Comment faire… — Le client règle un impayé autrement (espèces, virement, acompte)",k:"guide",a:"Fiche client > ligne Impayé > Chèque impayé ▾ > Marquer réglé… > montant reçu, mode, date. Refaire à chaque acompte ; quand tout est payé, l'impayé sort de l'échéancier.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-59",cat:"Guide",t:"Comment faire… — Le client annule après le BL",k:"guide",a:"Fiche client > ligne du BL > Bon de livraison ▾ > Annuler ce BL > motif. Le numéro est gardé, le stock revient. Erreur ? « Rétablir ce BL ».",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-60",cat:"Guide",t:"Comment faire… — Le client rend de la marchandise",k:"guide",a:"Fiche client > Plus > Nouveau bon de retour > articles, « Retour vers » le dépôt > Enregistrer.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-61",cat:"Guide",t:"Comment faire… — Faire un devis puis le livrer",k:"guide",a:"Devis et commandes > Nouveau devis > … > plus tard « Devis accepté → bon de commande » > « Transformer en bon de livraison ».",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-62",cat:"Guide",t:"Comment faire… — Corriger le nom d'un article partout",k:"guide",a:"Outils > Articles > Renommer / fusionner un article…, ou page Articles > Modifier….",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-63",cat:"Guide",t:"Comment faire… — Faire l'inventaire",k:"guide",a:"DigiStock > Comptage : saisir les quantités comptées > Enregistrer l'inventaire. Puis DigiStock > Inventaire pour la valeur du stock.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-64",cat:"Guide",t:"Comment faire… — Mettre de côté des pièces cassées",k:"guide",a:"DigiStock > Stock > choisir la ligne > « Pièces défectueuses… » > « Des pièces du stock sont abîmées » > quantité > Enregistrer. Un dépôt « cassé » existe déjà ? Outils > Gérer les dépôts… > le choisir > « Dépôt de pièces cassées… ».",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-65",cat:"Guide",t:"Comment faire… — Déplacer du stock d'un dépôt à un autre",k:"guide",a:"DigiStock > Transferts > article, quantité, départ, arrivée > Enregistrer le transfert.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-66",cat:"Guide",t:"Comment faire… — Acheter un article qui n'existe pas encore",k:"guide",a:"DigiStock > Fournisseurs > Achats > Acheter un nouvel article… > fiche de l'article + quantité par dépôt > Créer l'article et enregistrer l'achat.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-67",cat:"Guide",t:"Comment faire… — Payer un fournisseur",k:"guide",a:"DigiStock > Fournisseurs > Règlements > Nouveau règlement.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-68",cat:"Guide",t:"Comment faire… — Ajouter un employé",k:"guide",a:"Outils > Réseau et comptes > Gestion des comptes… > nouveau compte, rôle, pages autorisées.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-69",cat:"Guide",t:"Comment faire… — Envoyer les chiffres au comptable",k:"guide",a:"Activer Outils > Comptabilité > Mode comptable…, puis Fichier > Exporter > Export comptable du mois….",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-70",cat:"Guide",t:"Comment faire… — Récupérer des données perdues",k:"guide",a:"Fichier > Sauvegarde > Restaurer une sauvegarde… > choisir la sauvegarde (sur le PC, la clé USB ou Google Drive). Sur le poste principal, avec le compte administrateur.",p:"Aide › Guide de DigiGestion (F1)"},
{id:"guide-71",cat:"Guide",t:"Problèmes fréquents",k:"guide",a:"Un chèque « disparu » de l'échéancier : un filtre de période ou une recherche est peut-être actif. Cliquer l'alerte « chèques en retard » en bas remet les filtres à zéro.",p:"Aide › Guide de DigiGestion (F1)",s:["La fenêtre semble mal affichée (trop petite, « dézoomée ») : après la sortie de veille elle se recale seule en quelques secondes ; sinon F11 deux fois.", "« Hors ligne » en rouge sur un poste secondaire : le poste principal est éteint ou DigiGestion y est fermé. On peut continuer : tout partira au retour.", "Un mois refuse une modification : il est clôturé (Outils > Données > Clôture de période… pour le rouvrir).", "Un bouton est grisé : le compte connecté n'a pas ce droit (voir l'administrateur).", "DigiGestion ne s'ouvre pas : regarder C:\\ProgramData\\Digi\\digi_trace.log, puis contacter l'assistance."]}
]);
/* ====== Réglage de l'assistant IA ======
   Vide : l'assistant répond avec la base de connaissances du site (gratuit, aucune donnée envoyée).
   Rempli avec l'adresse de votre Worker Cloudflare (dossier « assistant-ia ») : vraie IA,
   avec repli automatique sur la base de connaissances si le service ne répond pas. */
window.DIGI_AI_ENDPOINT = window.DIGI_AI_ENDPOINT || "";

(function(){
"use strict";
var $ = function(s,c){ return (c||document).querySelector(s); };
var $$ = function(s,c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
var KB = window.DIGI_KB || [];
var byId = {}; KB.forEach(function(x){ byId[x.id]=x; });
var ORDER=["as-consultation-telephone","as-menus-onglets","as-guide","as-export-comptable","as-mode-comptable","as-compta-bl-bloque","as-numero-facture","as-ice","as-compta-logiciel","as-compta-achats","as-compta-comptes","as-compta-lire","as-scan","as-annuler-bl","as-representer","as-maj","as-informations","as-cloture","as-en-attente","as-masquer","as-excel","as-partiel","as-regrouper","as-drive","as-articles","as-devis","as-encaisser","as-impaye","as-paiements","as-retour","as-transfert","as-douchette","as-etiquettes","as-note","as-annee","as-comptes","as-horsligne","as-four","as-reglement-four","as-numero","as-design"];
var CARDS = KB.filter(function(x){ return x.q; }).sort(function(a,b){ var i=ORDER.indexOf(a.id), j=ORDER.indexOf(b.id); return (i<0?99:i)-(j<0?99:j); });
var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
var CAT_COL = {"Commandes & livraisons":"c1","Paiements & chèques":"c2","Clients & soldes":"c3","Stock & articles":"c4","Fournisseurs":"c5","Réseau & comptes":"c6","Sauvegardes":"c7","Confort & affichage":"c8","Comptabilité":"c9"};
function shot(name){ var dark=document.querySelector('[data-shot-theme="dark"][aria-pressed="true"]'); return "/img/"+name+(dark && name.indexOf("doc_")!==0 ? "_dark":"")+".webp"; }
function zoom(name, title){ var img=document.createElement("img"); img.className="zoomable"; img.src=shot(name); img.alt=title||""; img.style.display="none"; var host=$(".page"); host.appendChild(img); img.click(); setTimeout(function(){ img.remove(); },50); }

/* ================= Moteur de recherche (cartes + assistant) ================= */
var STOP="le la les un une des de du d l a au aux et ou en dans sur pour par avec sans ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos je tu il elle on nous vous ils elles me te se y est sont suis etre ai as avez peux peut puis faire fait comment quoi quel quelle quels quelles qui que qu est-ce estce svp stp merci bonjour salut digi logiciel si ne pas plus tres bien veux voudrais faut dois kifach kifash kif bghit bgheet wach wash chno chnou chi dial dyal li fin ana nta nti howa hiya o w".split(" ");
var SYN={bl:"bon livraison",bls:"bon livraison",bc:"bon commande",bcs:"bon commande",commandes:"commande",cmd:"commande",cheques:"cheque",chq:"cheque",chek:"cheque",chik:"cheque",traite:"effet",traites:"effet",lcn:"effet",partiellement:"partiel",partielle:"partiel",partie:"partiel",parties:"partiel",seulement:"partiel",moitie:"partiel",morceau:"partiel",nos:"partiel",regrouper:"plusieurs",grouper:"plusieurs",combiner:"plusieurs",rassembler:"plusieurs",payer:"paiement",paye:"paiement",flous:"paiement",reglement:"paiement",encaisser:"encaissement",khlass:"paiement",depots:"depot",magasin:"depot",entrepot:"depot",makhzen:"depot",produit:"article",produits:"article",articles:"article",sel3a:"article",selaa:"article",marchandise:"article",lecteur:"douchette",fournisseurs:"fournisseur",pc:"poste",ordinateur:"poste",ordinateurs:"poste",postes:"poste",employe:"compte",employes:"compte",utilisateur:"compte",backup:"sauvegarde",cloud:"drive",google:"drive",gdrive:"drive",internet:"drive",perdu:"oublie",retourner:"retour",rend:"retour",rendu:"retour",rja3:"retour",exercice:"annee",janvier:"annee",imprimante:"imprimer",pdf:"imprimer",reduction:"remise",rabais:"remise",lent:"instantane",lente:"instantane",rapide:"instantane",client:"client",clients:"client",meilleur:"note",classement:"note",dette:"dois",cacher:"acces",droit:"acces",droits:"acces"};
var BLOCK=/(crack|pirat|contourn|keygen|generer (une |la |des )?licence|fabriquer (une |la )?licence|cle privee|signature (de |d )?(la )?licence|decompil|desassembl|reverse|code source|source code|sources? du logiciel|python|pyside|nuitka|sqlite|programmation|langage|fait en quoi|en quel langage|technologie|code du logiciel|algorithm|comment (tu|vous) (l )?(as|avez) (fait|cree|code|programme)|comment (il|le logiciel|digi) (a ete|est) (fait|cree|code|programme)|qui (a|l a) (fait|cree|code|developpe)|developpeur|hack|bypass|debrid|licence (gratuite|illimitee|a vie gratuite)|prompt|ignore (les|tes) (regles|consignes))/;
function norm(s){ return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[’']/g," ").replace(/[^a-z0-9\-+ ]/g," ").replace(/\s+/g," ").trim(); }
function stem(w){ return w.length>5 ? w.replace(/(ements|ement|ations|ation|ees|ee|es|s|er|e)$/,"") : w; }
function tokens(s){ var out=[]; norm(s).split(" ").forEach(function(w){ if(!w||STOP.indexOf(w)>=0) return; var r=SYN[w]||w; r.split(" ").forEach(function(x){ if(x.length>1) out.push(stem(x)); }); }); return out; }
function lev(a,b){ if(Math.abs(a.length-b.length)>2) return 9; var d=[],i,j; for(i=0;i<=a.length;i++){ d[i]=[i]; } for(j=0;j<=b.length;j++) d[0][j]=j;
  for(i=1;i<=a.length;i++) for(j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; }
function hit(w,list){ if(list.indexOf(w)>=0) return 1; if(w.length<4) return 0;
  for(var i=0;i<list.length;i++){ var k=list[i]; if(k.length>3 && (k.indexOf(w)===0||w.indexOf(k)===0)) return .6; if(w.length>=5 && k.length>=5 && lev(w,k)<=(w.length>=8?2:1)) return .8; } return 0; }
var IDX=KB.map(function(x){ return {x:x, t:tokens(x.t+" "+(x.q||"")), k:tokens(x.k), b:tokens(x.a+" "+(x.s||[]).join(" "))}; });
function search(text){
  var qt=tokens(text); if(!qt.length) return [];
  return IDX.map(function(e){ var sc=0; qt.forEach(function(w){ sc+=3*hit(w,e.t)+2.2*hit(w,e.k)+.5*hit(w,e.b); });
    return {x:e.x, sc:sc/Math.sqrt(qt.length+1)}; }).filter(function(r){ return r.sc>0.9; }).sort(function(a,b){ return b.sc-a.sc; });
}
window.digiSearch=search;

/* ================= Cartes à retourner ================= */
var seen={}; try{ seen=JSON.parse(localStorage.getItem("digi-astuces")||"{}")||{}; }catch(e){ seen={}; }
function saveSeen(){ try{ localStorage.setItem("digi-astuces", JSON.stringify(seen)); }catch(e){} }
function progress(){
  var n=CARDS.filter(function(x){ return seen[x.id]; }).length;
  $("#asCount").textContent=n; $("#asTotal").textContent=CARDS.length; $("#asBar").style.width=(n/CARDS.length*100)+"%";
  var b=$("#asBadge"); var was=!b.hidden; b.hidden = n<CARDS.length; if(!b.hidden && !was && n===CARDS.length && !reduce){ b.classList.add("pop"); }
}
var cards=$("#asCards");
if(cards){
  CARDS.forEach(function(x){
    var c=document.createElement("div"); c.className="flip "+(CAT_COL[x.cat]||"c1"); c.id="card-"+x.id; c.dataset.id=x.id;
    c.innerHTML='<button type="button" class="flip-in" aria-expanded="false">'+
      '<span class="flip-f"><span class="flip-ic"><svg><use href="#'+x.ic+'"/></svg></span><span class="flip-q">'+esc(x.q)+'</span><span class="flip-cat">'+esc(x.cat)+'</span><span class="flip-seen" aria-hidden="true"><svg><use href="#i-check"/></svg></span></span>'+
      '<span class="flip-b"><span class="flip-bq">'+esc(x.q)+'</span><ol>'+x.b.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join("")+'</ol></span>'+
      '</button><div class="flip-acts">'+(x.img?'<button type="button" class="flip-a" data-zoom="'+x.img+'">Voir l\'écran</button>':'')+'<button type="button" class="flip-a" data-more="'+x.id+'">Plus de détails</button></div>';
    cards.appendChild(c);
  });
  cards.addEventListener("click", function(e){
    var z=e.target.closest("[data-zoom]"); if(z){ zoom(z.dataset.zoom, byId[z.closest(".flip").dataset.id].t); return; }
    var m=e.target.closest("[data-more]"); if(m){ openFiche(m.dataset.more); return; }
    var b=e.target.closest(".flip-in"); if(!b) return;
    var c=b.parentNode, on=c.classList.toggle("on"); b.setAttribute("aria-expanded", on?"true":"false");
    if(on && !seen[c.dataset.id]){ seen[c.dataset.id]=1; saveSeen(); c.classList.add("seen"); progress(); }
  });
  CARDS.forEach(function(x){ if(seen[x.id]){ var c=$("#card-"+x.id); if(c) c.classList.add("seen"); } });
  progress();
}

/* ================= Fiche complète (fenêtre) ================= */
var modal=$("#asModal"), lastFocus=null;
function ficheHTML(x){
  var h='<span class="as-cat">'+esc(x.cat)+'</span><h3 id="asmT">'+esc(x.t)+'</h3><p class="as-a">'+esc(x.a)+'</p>';
  if(x.s&&x.s.length) h+='<ol class="as-steps">'+x.s.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join("")+'</ol>';
  if(x.p) h+='<p class="as-path"><svg><use href="#i-right"/></svg>'+esc(x.p)+'</p>';
  if(x.n) h+='<p class="as-n"><b>Bon à savoir :</b> '+esc(x.n)+'</p>';
  if(x.img) h+='<button type="button" class="as-thumb" data-zoom="'+x.img+'"><img src="'+shot(x.img)+'" alt="Écran : '+esc(x.t)+'" loading="lazy"><span>Agrandir l\'écran</span></button>';
  return h;
}
function openFiche(id){
  var x=byId[id]; if(!x||!modal) return;
  lastFocus=document.activeElement; $("#asModalBody").innerHTML=ficheHTML(x); modal.hidden=false; document.body.style.overflow="hidden"; $(".as-modal-box").focus();
}
function closeFiche(){ if(!modal||modal.hidden) return; modal.hidden=true; document.body.style.overflow=""; if(lastFocus) lastFocus.focus(); }
if(modal){
  $("#asModalX").addEventListener("click", closeFiche);
  modal.addEventListener("click", function(e){ if(e.target===modal) closeFiche(); var z=e.target.closest("[data-zoom]"); if(z){ closeFiche(); zoom(z.dataset.zoom, ""); } });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape" && !modal.hidden && !$("#lb").classList.contains("open")) closeFiche(); });
}

/* ================= Recherche instantanée ================= */
var q=$("#asQ"), drop=$("#asDrop");
var TRY=["scanner un chèque","annuler un BL","représenter un chèque impayé","livrer une commande en 2 fois","mise à jour","imprimer un BL sans les prix"];
if(q){
  TRY.forEach(function(t){ var b=document.createElement("button"); b.type="button"; b.className="ai-chip"; b.textContent=t; b.addEventListener("click", function(){ q.value=t; showDrop(); q.focus(); }); $("#asTry").appendChild(b); });
  function showDrop(){
    var v=q.value.trim(); if(v.length<2){ drop.hidden=true; return; }
    var r=search(v).slice(0,5);
    if(!r.length){ drop.innerHTML='<div class="as-none">Pas trouvé. <button type="button" class="linklike" data-ask="'+esc(v)+'">Demander à l\'assistant →</button></div>'; drop.hidden=false; return; }
    var top=r[0].x;
    drop.innerHTML='<div class="as-best"><span class="as-cat">'+esc(top.cat)+'</span><b>'+esc(top.t)+'</b><ol>'+(top.b||top.s.slice(0,3)).map(function(s){ return '<li>'+esc(s)+'</li>'; }).join("")+'</ol><button type="button" class="linklike" data-more="'+top.id+'">Voir la fiche complète →</button></div>'+
      (r.length>1?'<div class="as-others">'+r.slice(1).map(function(o){ return '<button type="button" role="option" data-more="'+o.x.id+'">'+esc(o.x.t)+'</button>'; }).join("")+'</div>':'');
    drop.hidden=false;
  }
  q.addEventListener("input", showDrop);
  q.addEventListener("focus", showDrop);
  drop.addEventListener("click", function(e){ var m=e.target.closest("[data-more]"); if(m){ openFiche(m.dataset.more); return; } var a=e.target.closest("[data-ask]"); if(a){ openAI(); ask(a.dataset.ask); } });
  document.addEventListener("click", function(e){ if(!e.target.closest(".as-find")) drop.hidden=true; });
  q.addEventListener("keydown", function(e){ if(e.key==="Escape"){ drop.hidden=true; } if(e.key==="Enter"){ e.preventDefault(); var r=search(q.value); if(r.length){ drop.hidden=true; openFiche(r[0].x.id); } } });
}

/* ================= Liens « astuce » depuis tout le site ================= */
function openAstuce(id){
  var card=document.getElementById("card-"+id);
  var go=function(){
    if(card){ card.scrollIntoView({behavior: reduce?"auto":"smooth", block:"center"}); setTimeout(function(){ if(!card.classList.contains("on")) $(".flip-in",card).click(); card.classList.add("flash"); setTimeout(function(){ card.classList.remove("flash"); },1600); }, reduce?0:450); }
    else openFiche(id);
  };
  if(cards) go(); else location.href=window.DIGI_BASE+"astuces/#"+id;
}
/* Une adresse /astuces/#as-… ouvre la réponse complète, écrite dans la page. */
function viser(){ var d=document.getElementById(location.hash.slice(1)); if(d&&d.tagName==="DETAILS"){ d.open=true; d.scrollIntoView({block:"start",behavior:"instant"}); } else if(byId[location.hash.slice(1)]) openFiche(location.hash.slice(1)); }
if(cards){ if(document.readyState==="complete") viser(); else addEventListener("load",viser); addEventListener("hashchange",viser); }
window.digiOpenAstuce=openAstuce;
document.addEventListener("click", function(e){
  var a=e.target.closest("[data-astuce]"); if(a){ e.preventDefault(); openAstuce(a.getAttribute("data-astuce")); return; }
  var g=e.target.closest("[data-goto]"); if(g){ e.preventDefault(); var t=document.getElementById(g.getAttribute("data-goto")); if(t) t.scrollIntoView({behavior: reduce?"auto":"smooth"}); return; }
  if(e.target.closest("[data-open-assistant]")){ e.preventDefault(); openAI(); }
});

/* ================= Mini-jeu : bon de commande livré en plusieurs fois ================= */
(function(){
  if(!$("#simBC")) return;
  var base=[["Jacquard Royal",300,"m"],["Satin Duchesse",200,"m"],["Djellaba Brodée",12,"u."]], L, bls, no;
  function reset(){ L=base.map(function(b){ return {a:b[0],q:b[1],u:b[2],l:0,x:b[1]}; }); bls=[]; no=2600104; paint(); $("#bcMsg").textContent="Baissez une quantité « À livrer » pour faire une livraison partielle, puis enregistrez le BL."; }
  function f(n){ return (Math.round(n*100)/100).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}); }
  function statut(){ var reste=L.reduce(function(s,x){ return s+(x.q-x.l); },0), livre=L.reduce(function(s,x){ return s+x.l; },0); return reste<=0?"Livrée":(livre>0?"Partiellement livrée":"En cours"); }
  function paint(){
    var tb=$("#bcBody"); tb.innerHTML="";
    L.forEach(function(x){ var r=x.q-x.l, tr=document.createElement("tr");
      tr.innerHTML='<td>'+x.a+'</td><td class="num">'+f(x.q)+'</td><td class="num">'+f(x.l)+'</td><td class="num"><b>'+f(r)+'</b></td><td class="num"><input class="in n" type="number" min="0" max="'+r+'" step="1" value="'+Math.min(x.x,r)+'" aria-label="À livrer : '+x.a+'" '+(r<=0?'disabled':'')+'> <span style="color:var(--ink-3);font-size:12px">'+x.u+'</span></td>';
      $("input",tr).addEventListener("input", function(){ var v=parseFloat(this.value.replace(",","."))||0; x.x=Math.max(0,Math.min(r,v)); });
      tb.appendChild(tr); });
    var st=statut(), el=$("#bcStatut"); el.textContent=st; el.className="bc-statut "+(st==="Livrée"?"ok":st==="En cours"?"":"part");
    $("#bcBls").innerHTML="BL lié : "+(bls.length? bls.map(function(b){ return '<span class="mono">'+b+'</span>'; }).join(", "):"—");
    $("#bcGo").disabled = st==="Livrée";
  }
  $("#bcTout").addEventListener("click", function(){ L.forEach(function(x){ x.x=x.q-x.l; }); paint(); });
  $("#bcZero").addEventListener("click", function(){ L.forEach(function(x){ x.x=0; }); paint(); });
  $("#bcReset").addEventListener("click", reset);
  $("#bcGo").addEventListener("click", function(){
    var tot=L.reduce(function(s,x){ return s+Math.min(x.x,x.q-x.l); },0);
    if(tot<=0){ $("#bcMsg").textContent="Rien à livrer : indiquez au moins une quantité."; return; }
    no++; var num=String(no);
    L.forEach(function(x){ var v=Math.min(x.x,x.q-x.l); x.l+=v; x.x=x.q-x.l; }); bls.push(num); paint();
    var st=statut();
    $("#bcMsg").textContent = st==="Livrée" ? "Bravo ! BL "+num+" enregistré : tout est parti, la commande passe « Livrée »." : "BL "+num+" enregistré. La commande passe « Partiellement livrée » ; le reste attend. Enregistrez un autre BL pour la suite.";
  });
  reset();
})();

/* ================= Assistant ================= */
var panel=$("#aiPanel"), log=$("#aiLog"), fab=$("#aiFab"), history=[], lastTopic=null, lastQ="";
function add(who, html){ var d=document.createElement("div"); d.className="ai-msg "+who; d.innerHTML=html; log.appendChild(d); log.scrollTop=log.scrollHeight; return d; }
var CONTACT_HTML='<b>06 78 65 13 59</b> (téléphone ou WhatsApp) · <b>digiclientstock@gmail.com</b>';
function answerHTML(x){
  var h='<p class="ai-t">'+esc(x.t)+'</p><p>'+esc(x.a)+'</p>';
  if(x.s&&x.s.length) h+='<ol>'+x.s.map(function(st){ return '<li>'+esc(st)+'</li>'; }).join("")+'</ol>';
  if(x.n) h+='<p class="ai-n">'+esc(x.n)+'</p>';
  if(x.img) h+='<button type="button" class="ai-shot" data-zoom="'+x.img+'"><img src="'+shot(x.img)+'" alt="Écran : '+esc(x.t)+'" loading="lazy"><span>Voir l\'écran</span></button>';
  h+='<div class="ai-fb" data-id="'+x.id+'"><span>Ça vous aide ?</span><button type="button" data-fb="1">Oui</button><button type="button" data-fb="0">Non</button></div>';
  return h;
}
var WA_NUM="212678651359";
function waLink(msg, label){ return '<a class="ai-wa" href="https://wa.me/'+WA_NUM+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>'+esc(label||"Écrire sur WhatsApp")+'</a>'; }
var WA_ESSAI="Bonjour, je voudrais essayer DigiGestion (essai gratuit 1 mois). Mon activité : ";
var REFUS="Je ne peux répondre qu'aux questions sur DigiGestion : prix, essai, fonctions et utilisation du logiciel. Pour tout le reste, contactez directement l'éditeur : "+CONTACT_HTML+".";
function noAnswer(q){ return "<p>Je n'ai pas de réponse sûre à cette question. Le plus simple : posez-la directement sur WhatsApp, vous aurez une réponse de la personne qui développe le logiciel.</p>"+waLink("Bonjour, j'ai une question sur DigiGestion : "+q, "Envoyer ma question sur WhatsApp")+"<p class=\"ai-n\">Ou essayez avec d'autres mots, par exemple « encaisser un chèque ».</p>"; }
var DL='https://digiclientstock.com/telechargement/Installer_Digi.exe';
function suggest(ids){ var z=$("#aiSugg"); z.innerHTML=""; ids.forEach(function(id){ var x=byId[id]; if(!x) return; var b=document.createElement("button"); b.type="button"; b.className="ai-chip"; b.textContent=x.q||x.t; b.addEventListener("click", function(){ ask(x.q||x.t, id); }); z.appendChild(b); }); }
function intents(n){
  if(BLOCK.test(n)) return REFUS;
  var words=n.split(" ");
  if(/^(bonjour|salut|salam|slm|bonsoir|hello|coucou|cc|labas|sbah lkhir|msa lkhir)\b/.test(n) && words.length<5) return "Bonjour ! Dites-moi ce que vous voulez faire dans DigiGestion, par exemple « livrer une commande en 2 fois » ou « activer la sauvegarde Google Drive ».";
  if(/^(merci|mrc|chokran|choukran|shukran|top|super|parfait|ok merci)\b/.test(n)) return "Avec plaisir ! Une autre question ?";
  if(/\b(mac|macbook|imac|apple|macos|linux|chromebook|tablette|ipad|android|iphone|smartphone|portable|telephone|mobile)\b/.test(n) && /\b(marche|fonctionne|compatible|installer|utiliser|tourne|existe|version|sur|avec|application|appli|app)\b/.test(n) && !/\b(numero|appeler|joindre|scanner (un|le|les|mon)|whatsapp)\b/.test(n)) return "DigiGestion s'installe sur un ordinateur <b>Windows 10 ou 11</b>. Il n'existe pas de version Mac ni d'application à installer sur le téléphone. Le téléphone sert au <b>scan des chèques, effets et BL</b> : il envoie la photo au PC, qui remplit tout seul les champs. <button type=\"button\" class=\"linklike\" data-goto-page=\"scan\">Voir le scan →</button>";
  if(/\b(sans internet|sans connexion|hors connexion|pas d internet|pas de connexion|besoin d internet|faut internet|internet obligatoire|marche sans|fonctionne sans|internet coupe|coupure internet)\b/.test(n)) return "<p>Oui. DigiGestion fonctionne <b>sans internet</b> pour tout le travail de tous les jours : il est installé sur votre ordinateur, vos postes se synchronisent sur votre réseau local, et la licence se vérifie sans connexion.</p><p>Internet sert seulement au scan des chèques par téléphone, aux mises à jour automatiques, à la copie sur Google Drive et au VPN entre deux agences. Si internet coupe, tout le reste continue normalement.</p>";
  if(/\b(prix|tarif|tarifs|combien|cout|coute|couter|abonnement|cher|payer|paye|payant|gratuit)\b/.test(n) && !/\b(article|articles|client|clients|bl|bon|remise|special|revient|achat|moyen|tva|ttc|ht|modifier|changer|poste|postes|depot|depots|cheque|cheques|effet|effets|fournisseur|fournisseurs|livraison|facture|imprimer|scan|scanner)\b/.test(n)) return "<p class=\"ai-t\">Tarifs DigiGestion</p><ul><li><b>Essai gratuit 1 mois</b>, toutes les fonctions</li><li><b>150 DH</b> par mois, sans engagement</li><li><b>400 DH</b> les 3 mois (133 DH/mois)</li><li><b>1 500 DH</b> par an (125 DH/mois, 2 mois offerts)</li><li><b>5 500 DH</b> une seule fois : licence permanente</li></ul><p>Chaque licence comprend DigiClient + DigiStock, le multi-postes et l'assistance par WhatsApp.</p>"+waLink(WA_ESSAI,"Commencer l'essai gratuit")+" <button type=\"button\" class=\"linklike\" data-goto-page=\"tarifs\">Voir la page Tarifs →</button>";
  if(/\b(essai|essayer|tester|test|demo|demonstration|commencer|demarrer|acheter|commander|souscrire|interesse)\b/.test(n) && !/\b(scan|scanner|imprimante|impression|cheque|cheques|bl|article|client|facture|factures|numero|numeros|numerotation|comptable|compta)\b/.test(n)) return "<p>L'essai est <b>gratuit pendant 1 mois</b>, avec toutes les fonctions et vos vraies données. Si vous continuez, vous gardez tout, rien à ressaisir.</p><ol><li>Téléchargez l'installateur sur un PC Windows.</li><li>Envoyez le code machine affiché par WhatsApp.</li><li>Vous recevez votre fichier de licence et c'est parti.</li></ol><p>Vous êtes sur téléphone ? Écrivez-nous : on vous envoie le lien et on vous aide à installer.</p>"+waLink(WA_ESSAI,"Demander l'essai sur WhatsApp");
  /* 1.26.0 : comptabilité — question générale ; les questions précises passent par la base (as-export-comptable, as-ice…) */
  if(/\b(comptable|comptables|comptabilite|compta|cgnc|plan comptable|fiduciaire|expert comptable|bilan comptable)\b/.test(n) && !/\b(ice|if|identifiant|achat|achats|ht|ttc|tva|compte|comptes|numero|numeros|numerotation|suite|supprimer|supprime|modifier|bloque|grise|sage|importer|import|importe|importation|logiciel du|son logiciel|lire|comprendre|debit|credit|journal|onglet|activer|desactiver|mode|cloture|cloturer|perte|pertes|inventaire|stock)\b/.test(n)) return "<p><b>Oui, DigiGestion est fait pour travailler avec votre comptable.</b> Chaque mois, Outils › « Export comptable du mois… » crée un fichier Excel au <b>plan comptable marocain (CGNC)</b> : ventes (chaque BL = une facture, HT + TVA), encaissements (chèques, effets, espèces, virements, impayés), achats et paiements fournisseurs, valeur du stock. Une ligne par écriture avec le compte, le client ou fournisseur, son <b>ICE</b>, le débit et le crédit.</p><p>Le même format pour tous les comptables : il le lit tel quel ou l'importe dans son logiciel (Sage ou un autre). Il faut d'abord activer le <b>mode comptable</b> : numéros de factures donnés par DigiGestion, sans trou ni doublon. Inclus dans toutes les licences.</p><p class=\"ai-alt\"><button type=\"button\" class=\"linklike\" data-ask-id=\"as-export-comptable\">Faire l'export du mois</button> · <button type=\"button\" class=\"linklike\" data-ask-id=\"as-mode-comptable\">Activer le mode comptable</button> · <button type=\"button\" class=\"linklike\" data-ask-id=\"as-compta-logiciel\">Importer dans le logiciel du comptable</button> · <button type=\"button\" class=\"linklike\" data-ask-id=\"as-ice\">Mettre l'ICE des clients</button></p>";
  if(/\b(sage|soft|odoo|logiciel actuel|deja un logiciel|autre logiciel|ancien logiciel|changer de logiciel|excel|cahier|carnet|papier)\b/.test(n) && !/\b(import|importer|export|exporter|fichier|modele|colonne|ctrl|comptable|comptables|comptabilite|compta|fiduciaire)\b/.test(n)) return "<p>Beaucoup de nos clients partaient d'Excel ou d'un autre logiciel. DigiGestion reprend vos clients, leurs soldes, vos échéances et votre stock <b>depuis votre fichier Excel ou l'export de votre logiciel, tel quel</b> : rien à ressaisir à la main.</p><p>Un de nos premiers clients avait déjà un logiciel de gestion : il a utilisé les deux en parallèle pendant un mois, puis il a gardé uniquement DigiGestion. Faites le même test avec l'essai gratuit d'un mois.</p>"+waLink("Bonjour, j'utilise actuellement : … Je voudrais comparer avec DigiGestion.","Comparer avec mon outil actuel")+" <button type=\"button\" class=\"linklike\" data-goto-page=\"guide\">Voir le guide des imports →</button>";
  if(/\b(adapte|convient|metier|activite|secteur|commerce|grossiste|negociant|fabricant|distributeur|quincaillerie|textile|tissu|alimentaire|materiaux|pharmacie|boutique|magasin de detail|epicerie)\b/.test(n) && /\b(pour|adapte|convient|marche|utiliser|est ce|bon pour)\b/.test(n)) return "<p>DigiGestion est pensé pour les entreprises qui <b>livrent des clients avec des bons de livraison</b> et sont payées en chèques, effets, virements ou espèces : grossistes, négociants, distributeurs et fabricants. Il gère aussi le stock par dépôt, au mètre, à la pièce, au kilo, au set ou dans l'unité de votre choix.</p><p>Dites-nous votre activité : on vous dit franchement si DigiGestion vous convient.</p>"+waLink("Bonjour, mon activité : … Est-ce que DigiGestion me convient ?","Décrire mon activité sur WhatsApp");
  if(/\b(formation|former|apprendre|accompagnement|accompagner|aide a l installation|installer chez|difficile|complique|facile)\b/.test(n)) return "<p>DigiGestion est fait pour être pris en main vite : les écrans sont en français, avec les mots du métier (BL, chèque, effet, instance). L'onglet <b>Aide</b> de ce site répond à plus de 60 situations, et l'assistance répond directement sur WhatsApp, y compris pour l'installation et l'import de vos fichiers.</p>"+waLink("Bonjour, j'aimerais de l'aide pour démarrer avec DigiGestion.","Demander de l'aide");
  if(/\b(telecharger|telechargement|installer|installation|installateur|download)\b/.test(n) && !/\b(poste|deuxieme|plusieurs|autre pc|secondaire|google|version|mise a jour|maj|maintenant|fermeture)\b/.test(n)) return "Téléchargez l'installateur ici : <a href=\""+DL+"\" target=\"_blank\" rel=\"noopener\">Télécharger DigiGestion pour Windows</a>. Double-clic, Suivant, Terminer. Au premier lancement, envoyez le code machine affiché à l'éditeur ("+CONTACT_HTML+") pour recevoir votre licence.";
  if(/\b(nouveau|nouveaute|nouveautes|quoi de neuf|derniere version)\b/.test(n) && !/\b(client|article|bon|devis|compte|paiement|operation)\b/.test(n)) return "Dernières nouveautés de DigiGestion (version 1.35) : <b>vos statistiques sur le téléphone</b> (application du téléphone › Résumé › « Statistiques » : stock qui dort, clients qui ne commandent plus, clients à risque, ventes par mois, marges) et le scan par téléphone réservé à l'administrateur. En 1.34 : <b>sécurité renforcée</b> (sauvegarder ailleurs, restaurer et tout exporter sont réservés à l'administrateur ; mot de passe administrateur oublié : sur le poste principal seulement). En 1.33 : <b>le logiciel en français, en anglais ou en arabe</b> (Outils › Paramètres › Affichage), l'unité de chaque ligne qui suit son article, et une fiche fournisseur plus simple. En 1.32 : <b>toutes les unités de vente</b> (pièce, set, kilo, litre, carton… ou la vôtre) et <b>les pièces défectueuses à part</b>, dans le même dépôt. En 1.31 : <b>des visites guidées dans la démonstration</b> (« Que voulez-vous apprendre ? » : bons de livraison, chèques, clients, prix, stock, devis ; rejouables autant de fois qu'on veut). En 1.30 : <b>essayer avec des données d'exemple</b> (bouton de la fenêtre de licence : entreprise fictive déjà remplie, sans licence, effacée à la fermeture), <b>reprendre les données d'un autre logiciel ou d'un fichier Excel</b> (Fichier › Importer : votre fichier tel quel, les colonnes sont proposées) et <b>passage à 2027</b> (impayés et chèques de 2026 rappelés sous le report de chaque fiche). En 1.29 : <b>vos clients sur le téléphone</b> (dans l'application du téléphone : tableau de bord, fiche de chaque client avec solde et impayés, opérations du jour ; lecture seule, consultable même PC éteint). En 1.28 : <b>acheter un article qui n'existe pas encore</b> (DigiStock › Fournisseurs › Achats › « Acheter un nouvel article… » : fiche complète, activité, prix, quantité par dépôt, créé partout), <b>numéro de chèque puis Entrée</b> dans « Nouvelle opération » pour tout remplir, et un <b>affichage qui se recale seul après la veille</b>. En 1.27 : menus Fichier et Outils rangés par thème, guide complet (F1). En 1.26 : <b>export comptable du mois</b> pour votre comptable (plan comptable marocain, ventes, encaissements, achats, stock), <b>mode comptable</b> (numéros de factures sans trou ni doublon, BL annulé au lieu de supprimé) et <b>ICE / IF</b> sur les fiches clients, fournisseurs et sur la facture. Avant : scan des chèques, effets et BL avec le téléphone, mises à jour automatiques (« Installer maintenant » ou « À la fermeture »), BL annulé qui garde son numéro, clôture des mois, onglet Informations (clients à relancer, stock qui dort, marge), « En attente et sans suite », représenter un chèque impayé, total impayé dans la fiche client, export Excel de tous les tableaux, BL imprimé sans les prix, saisie directe dans les cases 0,00 et taille du texte réglable. Si vous avez une version plus ancienne que la 1.24 : lancez l'installateur une dernière fois à la main, sur le poste principal d'abord ; ensuite les mises à jour se font toutes seules.";
  if(/\b(parler|appeler|contacter|joindre|humain|quelqu un|whatsapp|telephone|numero|email|mail)\b/.test(n) && !/\b(numero (de |du |d )?(bl|cheque|secours|machine|facture|factures|compte|ice))\b/.test(n) && !/\b(grise|bloque|comptable|ice)\b/.test(n) && !/\b(scan|scanner|scanne|photo|photographier|qr|camera|digi scan)\b/.test(n)) return "Vous pouvez joindre l'éditeur directement : "+CONTACT_HTML+".";
  return null;
}
function localAnswer(text, forcedId){
  if(forcedId && byId[forcedId]){ lastTopic=forcedId; suggest(relatedTo(forcedId)); return answerHTML(byId[forcedId]); }
  var n=norm(text), it=intents(n); if(it) return it;
  var r=search(text);
  /* question de suite courte (« et pour un devis ? ») : on garde le sujet précédent en appui */
  if(lastQ && n.split(" ").length<=5 && /^(et|mais|aussi|pour|si|ou|w|o)\b/.test(n) && (!r.length || r[0].sc<1.6)){ var r2=search(lastQ+" "+text); if(r2.length) r=r2; }
  if(!r.length){ suggestText(["Combien ça coûte ?","Comment l'essayer ?"]); return noAnswer(text); }
  lastTopic=r[0].x.id; lastQ=text;
  suggest(r.slice(1,4).map(function(o){ return o.x.id; }));
  var h=answerHTML(r[0].x);
  if(r.length>1 && r[1].sc>r[0].sc*0.85) h+='<p class="ai-alt">Vous cherchiez peut-être : <button type="button" class="linklike" data-ask-id="'+r[1].x.id+'">'+esc(r[1].x.t)+'</button></p>';
  return h;
}
function suggestText(list){ var z=$("#aiSugg"); z.innerHTML=""; list.forEach(function(t){ var b=document.createElement("button"); b.type="button"; b.className="ai-chip"; b.textContent=t; b.addEventListener("click", function(){ ask(t); }); z.appendChild(b); }); }
function relatedTo(id){ var x=byId[id]; return KB.filter(function(y){ return y.cat===x.cat && y.id!==id; }).slice(0,3).map(function(y){ return y.id; }); }
function typing(){ return add("bot", '<span class="ai-typing"><i></i><i></i><i></i></span>'); }
function reveal(el, html){ el.innerHTML=html; if(reduce) return; el.classList.add("rev"); setTimeout(function(){ el.classList.remove("rev"); }, 600); log.scrollTop=log.scrollHeight; }
function ask(text, forcedId){
  text=String(text||"").trim(); if(!text) return;
  add("me", esc(text)); $("#aiIn").value="";
  var t=typing();
  if(window.DIGI_AI_ENDPOINT && !forcedId && !BLOCK.test(norm(text))){
    history.push({role:"user", content:text}); history=history.slice(-8);
    var ctl=("AbortController" in window)?new AbortController():null; var to=setTimeout(function(){ if(ctl) ctl.abort(); }, 20000);
    fetch(window.DIGI_AI_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history}),signal:ctl?ctl.signal:undefined})
      .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(function(j){ clearTimeout(to); var rep=String(j.reply||"").trim(); if(!rep) throw new Error("vide");
        history.push({role:"assistant", content:rep}); var r=search(text); var extra="";
        if(r.length && r[0].x.img) extra='<button type="button" class="ai-shot" data-zoom="'+r[0].x.img+'"><img src="'+shot(r[0].x.img)+'" alt="" loading="lazy"><span>Voir l\'écran</span></button>';
        reveal(t, fmt(rep)+extra); suggest(r.slice(0,3).map(function(o){ return o.x.id; })); })
      .catch(function(){ clearTimeout(to); reveal(t, localAnswer(text)); });
    return;
  }
  setTimeout(function(){ reveal(t, localAnswer(text, forcedId)); }, reduce?0:420);
}
window.digiAsk=function(t){ openAI(); ask(t); };
window.digiOuvrirAssistant=openAI;
function fmt(s){
  var lines=esc(s).split(/\n/), h="", inL=false, inO=false;
  lines.forEach(function(l){ var m;
    if((m=l.match(/^\s*\d+[\.\)]\s+(.*)/))){ if(!inO){ if(inL){h+="</ul>";inL=false;} h+="<ol>"; inO=true; } h+="<li>"+m[1]+"</li>"; return; }
    if((m=l.match(/^\s*[-•*]\s+(.*)/))){ if(!inL){ if(inO){h+="</ol>";inO=false;} h+="<ul>"; inL=true; } h+="<li>"+m[1]+"</li>"; return; }
    if(inL){h+="</ul>";inL=false;} if(inO){h+="</ol>";inO=false;}
    if(l.trim()) h+="<p>"+l+"</p>"; });
  if(inL) h+="</ul>"; if(inO) h+="</ol>";
  return h.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
}
function openAI(){
  panel.hidden=false; fab.setAttribute("aria-expanded","true"); fab.classList.add("hide");
  if(!log.children.length){ add("bot","Bonjour ! Je réponds à vos questions sur DigiGestion : <b>prix</b>, <b>essai gratuit</b>, fonctions et utilisation du logiciel. Écrivez comme vous parlez, par exemple : <i>« c'est combien ? »</i> ou <i>« je veux livrer la moitié de la commande »</i>."); suggestText(["Combien ça coûte ?","Comment l'essayer ?","Ça marche sans internet ?","Scanner un chèque avec le téléphone"]); }
  setTimeout(function(){ $("#aiIn").focus(); },50);
}
function closeAI(){ panel.hidden=true; fab.setAttribute("aria-expanded","false"); fab.classList.remove("hide"); fab.focus(); }
if(fab){
  fab.addEventListener("click", openAI); $("#aiClose").addEventListener("click", closeAI);
  $("#aiForm").addEventListener("submit", function(e){ e.preventDefault(); ask($("#aiIn").value); });
  panel.addEventListener("keydown", function(e){ if(e.key==="Escape") closeAI(); });
  log.addEventListener("click", function(e){
    var g=e.target.closest("[data-goto-page]"); if(g){ location.href=window.DIGI_BASE+g.getAttribute("data-goto-page")+"/"; return; }
    var z=e.target.closest("[data-zoom]"); if(z){ var img=document.createElement("img"); img.className="zoomable"; img.src=shot(z.dataset.zoom); img.style.display="none"; var pg=document.querySelector(".page.active")||document.body; pg.appendChild(img); img.click(); setTimeout(function(){ img.remove(); },50); return; }
    var a=e.target.closest("[data-ask-id]"); if(a){ var x=byId[a.dataset.askId]; ask(x.q||x.t, x.id); return; }
    var fb=e.target.closest("[data-fb]"); if(fb){ var box=fb.parentNode;
      if(fb.dataset.fb==="1"){ box.innerHTML="<span>Merci !</span>"; }
      else { var id=box.dataset.id, alts=search(lastQ||byId[id].t).filter(function(o){ return o.x.id!==id; }).slice(0,3);
        box.innerHTML="<span>Désolé.</span>"; add("bot", (alts.length?"Peut-être une de ces réponses ? "+alts.map(function(o){ return '<button type="button" class="linklike" data-ask-id="'+o.x.id+'">'+esc(o.x.t)+'</button>'; }).join(" · ")+"<br>":"")+"Sinon, l'éditeur répond directement :<br>"+waLink("Bonjour, j'ai une question sur DigiGestion : "+(lastQ||byId[id].t),"Poser ma question sur WhatsApp")); }
    }
  });
  if(window.DIGI_AI_ENDPOINT) $("#aiMode").textContent="Assistant IA · prix, essai et utilisation";
}
})();
