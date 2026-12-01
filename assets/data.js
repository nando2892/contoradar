// DATI DIMOSTRATIVI / DEMO DATA / DONNÉES DE DÉMONSTRATION
// Banche e condizioni inventate per la demo live, una serie per mercato.
// Il team "Dati & Ricerca conti" le sostituirà con i fogli informativi reali.
(function(){
  const c = (id,banca,nome,colore,tipo,canone,canoneUnder30,bonifico,prelievoAltre,carta,deposito,digitale,filiale,affidabilita,rating,recensioni,extra,eta)=>({id,banca,nome,colore,tipo,canone,canoneUnder30,bonifico,prelievoAltre,carta,deposito,digitale,filiale,affidabilita,rating,recensioni,extra,eta:eta||[18,99]});
  window.MARKETS = {
    IT: { name:{it:"Italia",en:"Italy",fr:"Italie"}, currency:"EUR", locale:"it-IT", tax:0.26, conti:[
      c("neo","NeoBank Demo","Conto Neo Zero","#6C5CE7","privato",0,0,0,2,0,2.1,5,1,4,4.5,1830,{it:"Canone zero con app completa",en:"Zero fee with a full app",fr:"Zéro frais avec appli complète"}),
      c("alfa","Banca Alfa Demo","Conto Alfa Giovani","#0984E3","privato",6,0,0,0,0,1.5,4,4,5,4.2,2410,{it:"Gratis fino a 30 anni, poi 6 €/mese",en:"Free until 30, then €6/month",fr:"Gratuit jusqu’à 30 ans, puis 6 €/mois"},[18,30]),
      c("beta","Banca Beta Demo","Conto Beta Risparmio","#00B894","privato",2,2,0,1.5,0,3.0,4,2,4,4.0,960,{it:"Conto deposito collegato al tasso più alto",en:"Linked savings at the top rate",fr:"Épargne liée au meilleur taux"}),
      c("gamma","Banca Gamma Demo","Conto Gamma Classic","#E17055","privato",8,4,1,0,1,0.5,3,5,5,3.8,3120,{it:"Rete di filiali capillare",en:"Wide branch network",fr:"Large réseau d’agences"}),
      c("delta","Delta Online Demo","Conto Delta Smart","#FDCB6E","privato",0,0,0,0,0,1.8,5,1,3,4.4,720,{it:"Prelievi gratis ovunque in Italia",en:"Free withdrawals anywhere in Italy",fr:"Retraits gratuits partout en Italie"}),
      c("senior","Banca Omega Demo","Conto Omega Senior","#636E72","privato",3,3,0.5,0,0,1.2,2,5,5,4.1,540,{it:"Pensione accreditata e assistenza in filiale",en:"Pension credit and in-branch help",fr:"Versement de la retraite et aide en agence"},[60,99]),
      c("pro","NeoBank Demo","Conto Neo Business","#6C5CE7","azienda",0,0,0,2,0,1.0,5,1,4,4.3,640,{it:"Per partite IVA: fatture e F24 in app",en:"For freelancers: invoices and taxes in-app",fr:"Pour indépendants : factures et impôts dans l’appli"}),
      c("impresa","Banca Alfa Demo","Conto Alfa Impresa","#0984E3","azienda",15,15,0.5,0,2,1.5,4,4,5,4.0,880,{it:"POS e consulente dedicato inclusi",en:"Card terminal and dedicated adviser",fr:"Terminal de paiement et conseiller dédié"}),
      c("start","Delta Online Demo","Conto Delta Start-up","#FDCB6E","azienda",5,5,0,0,0,2.0,5,1,3,4.2,310,{it:"Più carte per i collaboratori",en:"Extra cards for your team",fr:"Cartes supplémentaires pour l’équipe"}),
      c("pmi","Banca Gamma Demo","Conto Gamma PMI","#E17055","azienda",20,20,0.8,0,2,0.8,3,5,5,3.7,1200,{it:"Fidi e anticipo fatture",en:"Credit lines and invoice financing",fr:"Lignes de crédit et affacturage"})
    ]},
    FR: { name:{it:"Francia",en:"France",fr:"France"}, currency:"EUR", locale:"fr-FR", tax:0.30, conti:[
      c("lum","Banque Lumière Démo","Compte Lumière Essentiel","#2D3A8C","privato",0,0,0,1,0,2.4,5,1,4,4.4,2150,{it:"Zero canone, 100% online",en:"No fee, 100% online",fr:"Zéro frais, 100 % en ligne"}),
      c("azur","Crédit Azur Démo","Compte Azur Jeunes","#0077B6","privato",5,0,0,0,0,1.6,4,4,5,4.1,1880,{it:"Gratis fino a 28 anni",en:"Free until 28",fr:"Gratuit jusqu’à 28 ans"},[18,28]),
      c("riv","Banque Rivage Démo","Compte Rivage Épargne","#2A9D8F","privato",2,2,0,1.2,0,3.1,4,2,4,3.9,870,{it:"Livret collegato al tasso più alto",en:"Linked savings at the top rate",fr:"Livret lié au meilleur taux"}),
      c("prov","Caisse Provence Démo","Compte Provence Classique","#C1121F","privato",9,5,0,0,1.5,0.6,3,5,5,3.7,3400,{it:"Agenzie in ogni città",en:"Branches in every town",fr:"Des agences dans chaque ville"}),
      c("neoc","NéoCompte Démo","NéoCompte Libre","#7B2CBF","privato",0,0,0,0,0,1.9,5,1,3,4.5,990,{it:"Prelievi gratis in tutta l’area euro",en:"Free withdrawals across the eurozone",fr:"Retraits gratuits dans toute la zone euro"}),
      c("sen","Banque Sérénité Démo","Compte Sérénité Senior","#6C757D","privato",3,3,0,0,0,1.3,2,5,5,4.0,610,{it:"Assistenza telefonica dedicata",en:"Dedicated phone support",fr:"Assistance téléphonique dédiée"},[60,99]),
      c("lpro","Banque Lumière Démo","Compte Lumière Pro","#2D3A8C","azienda",0,0,0,1,0,1.1,5,1,4,4.2,720,{it:"Per auto-entrepreneur",en:"For sole traders",fr:"Pour auto-entrepreneurs"}),
      c("apro","Crédit Azur Démo","Compte Azur Entreprise","#0077B6","azienda",18,18,0.4,0,2,1.4,4,4,5,3.9,1010,{it:"Conseiller dedicato e TPE",en:"Dedicated adviser and card terminal",fr:"Conseiller dédié et TPE"}),
      c("nstart","NéoCompte Démo","NéoCompte Start","#7B2CBF","azienda",6,6,0,0,0,2.0,5,1,3,4.3,280,{it:"Carte per tutto il team",en:"Cards for the whole team",fr:"Cartes pour toute l’équipe"})
    ]},
    GB: { name:{it:"Regno Unito",en:"United Kingdom",fr:"Royaume-Uni"}, currency:"GBP", locale:"en-GB", tax:0.20, conti:[
      c("north","Northgate Demo Bank","Northgate Everyday","#1D3557","privato",0,0,0,0,0,2.6,4,3,5,4.3,2600,{it:"Nessun canone, filiali e app",en:"No fee, branches and app",fr:"Sans frais, agences et appli"}),
      c("kite","Kite Demo","Kite Current Account","#E63946","privato",0,0,0,0,0,3.2,5,1,3,4.6,1450,{it:"Risparmi automatici dall’app",en:"Automatic savings pots",fr:"Épargne automatique dans l’appli"}),
      c("pillar","Pillar Online Demo","Pillar Student","#457B9D","privato",0,0,0,0,0,1.5,5,1,4,4.2,980,{it:"Scoperto gratuito per studenti",en:"Interest-free student overdraft",fr:"Découvert gratuit pour étudiants"},[18,25]),
      c("harb","Harbour Demo Building Society","Harbour Classic","#2A9D8F","privato",3,3,0,0,0,3.5,3,5,5,4.0,1320,{it:"Tasso di risparmio tra i più alti",en:"One of the best savings rates",fr:"Un des meilleurs taux d’épargne"}),
      c("crown","Crown Demo Bank","Crown Premier","#6D597A","privato",15,15,0,0,0,1.0,4,4,5,3.8,2900,{it:"Assicurazione viaggio inclusa",en:"Travel insurance included",fr:"Assurance voyage incluse"}),
      c("nbiz","Northgate Demo Bank","Northgate Business","#1D3557","azienda",6,6,0.2,0,0,1.2,4,3,5,4.0,760,{it:"Incassi e bonifici integrati",en:"Integrated payments",fr:"Paiements intégrés"}),
      c("kbiz","Kite Demo","Kite Business","#E63946","azienda",0,0,0,0,0,1.8,5,1,3,4.4,540,{it:"Fatture e tasse dall’app",en:"Invoices and tax in-app",fr:"Factures et impôts dans l’appli"})
    ]}
  };
})();
