(function(){
  const $ = s => document.querySelector(s);
  const LANG = (document.documentElement.lang || 'it').slice(0,2);
  const T = {
    it:{count:(n,t)=>`${n} conti per ${t} analizzati in base alle tue risposte`, priv:'privati', biz:'aziende e partite IVA',
        best:'Il più adatto a te', fee:'canone al mese', transfer:'bonifico online', atm:'prelievo altre banche', dep:'conto deposito lordo',
        score:'punteggio per te', yearly:'costo annuo', interest:'interessi netti', reviews:'recensioni', on:'su',
        free:'0 €', na:'n.d.', more:n=>`Altri ${n} conti con Premium`, moreTxt:'Tutto il mercato, avvisi su canoni e tassi, confronto con il tuo conto attuale.',
        cta:'Prova Premium · 3,99 €/mese', confirm:'Demo: attivare Premium? (nessun pagamento reale)',
        whyZero:'Nessun canone: il costo dipende solo da come lo usi.', whyInt:r=>`Il rendimento (${r}% lordo) pesa a tuo favore.`, whyApp:'App completa: gestisci tutto dal telefono.', whyBranch:'Rete di filiali tra le più estese.',
        verified:'Verificato il', source:'Fonte', market:'Mercato', demo:'Demo · banche e condizioni dimostrative', real:d=>`Dati reali verificati il ${d} sui siti delle banche · verifica sempre il foglio informativo`, noResults:'Nessun conto per questo profilo.'},
    en:{count:(n,t)=>`${n} accounts for ${t} ranked on your answers`, priv:'individuals', biz:'businesses and freelancers',
        best:'Best match for you', fee:'monthly fee', transfer:'online transfer', atm:'other-bank ATM', dep:'savings rate (gross)',
        score:'your score', yearly:'yearly cost', interest:'net interest', reviews:'reviews', on:'from',
        free:'0', na:'n/a', more:n=>`${n} more accounts with Premium`, moreTxt:'The whole market, alerts on fees and rates, comparison with your current account.',
        cta:'Try Premium · €3.99/month', confirm:'Demo: turn on Premium? (no real payment)',
        whyZero:'No monthly fee: your cost depends only on how you use it.', whyInt:r=>`The ${r}% gross rate works in your favour.`, whyApp:'Full-featured app: manage everything from your phone.', whyBranch:'One of the widest branch networks.',
        verified:'Verified on', source:'Source', market:'Market', demo:'Demo · banks and terms are illustrative', real:d=>`Real data verified on ${d} from the banks’ websites · always check the official terms`, noResults:'No accounts for this profile.'},
    fr:{count:(n,t)=>`${n} comptes pour ${t} classés selon vos réponses`, priv:'particuliers', biz:'entreprises et indépendants',
        best:'Le plus adapté à vous', fee:'frais mensuels', transfer:'virement en ligne', atm:'retrait autre banque', dep:'taux d’épargne brut',
        score:'votre score', yearly:'coût annuel', interest:'intérêts nets', reviews:'avis', on:'sur',
        free:'0', na:'n.c.', more:n=>`${n} autres comptes avec Premium`, moreTxt:'Tout le marché, alertes sur les frais et les taux, comparaison avec votre compte actuel.',
        cta:'Essayer Premium · 3,99 €/mois', confirm:'Démo : activer Premium ? (aucun paiement réel)',
        whyZero:'Aucuns frais mensuels : le coût dépend seulement de votre usage.', whyInt:r=>`Le taux de ${r} % brut joue en votre faveur.`, whyApp:'Appli complète : tout se gère depuis le téléphone.', whyBranch:'Un des plus grands réseaux d’agences.',
        verified:'Vérifié le', source:'Source', market:'Marché', demo:'Démo · banques et conditions fictives', real:d=>`Données réelles vérifiées le ${d} sur les sites des banques · vérifiez toujours la fiche officielle`, noResults:'Aucun compte pour ce profil.'}
  }[LANG] || null;
  const FREE = 3;
  const q = new URLSearchParams(location.search);
  const store = { get:k=>{try{return localStorage.getItem(k)}catch(e){return null}}, set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}} };
  let premium = store.get('cr_premium') === '1';
  const DEFAULT_BY_LANG = {it:'IT', fr:'FR', en:'GB'};
  let market = null;

  const setRadio = (name,v)=>{ const el=document.querySelector(`input[name=${name}][value="${v}"]`); if(el) el.checked=true; };
  if(q.get('tipo')) setRadio('tipo', q.get('tipo'));
  if(q.get('eta')) $('#eta').value = q.get('eta');
  if(q.get('prio')) setRadio('prio', q.get('prio'));

  const val = id => Number($(id).value);
  const M = () => MARKETS[market];
  const money = (n, dec) => n.toLocaleString(M().locale,{style:'currency',currency:M().currency,maximumFractionDigits:dec?2:0,minimumFractionDigits:0});
  const num = n => n.toLocaleString(M().locale);
  const tr = x => (x && typeof x === 'object') ? (x[LANG] || x.it || '') : (x || '');
  const z = v => (v === null || v === undefined) ? 0 : v;
  const show = (v, dec) => (v === null || v === undefined) ? T.na : (v === 0 ? money(0) : money(v, dec));

  function compute(){
    const tipo = document.querySelector('input[name=tipo]:checked').value;
    const eta = val('#eta'), bon = val('#bon'), prel = val('#prel'), risp = val('#risp');
    const prio = document.querySelector('input[name=prio]:checked').value;
    $('#bonV').textContent = bon; $('#prelV').textContent = prel; $('#rispV').textContent = money(risp);

    let list = M().conti.filter(c => c.tipo === tipo && eta >= c.eta[0] && eta <= c.eta[1]).map(c => {
      const canone = (eta < 30 && c.canoneUnder30 !== null && c.canoneUnder30 !== undefined) ? c.canoneUnder30 : c.canone;
      const costo = z(canone)*12 + bon*z(c.bonifico)*12 + prel*z(c.prelievoAltre)*12 + z(c.carta)*12;
      const interessi = risp * z(c.deposito)/100 * (1 - M().tax);
      let s = -(costo - interessi);
      if(prio==='interessi') s += z(c.deposito)*40;
      if(prio==='digitale') s += z(c.digitale)*25;
      if(prio==='filiale') s += z(c.filiale)*30;
      if(prio==='costo') s += (canone===0?30:0);
      // dato non verificato: non deve avvantaggiare il conto
      s -= [canone, c.bonifico, c.prelievoAltre, c.carta].filter(v => v === null || v === undefined).length * 25;
      if(c.affidabilita) s += (c.affidabilita-3)*10;
      if(c.rating) s += (c.rating-4)*20;
      return {...c, canoneEff:canone, costo, interessi, raw:s};
    });
    const hi=Math.max(...list.map(c=>c.raw)), lo=Math.min(...list.map(c=>c.raw));
    list=list.map(c=>({...c, score: hi===lo?90:Math.round(58+38*(c.raw-lo)/(hi-lo))})).sort((a,b)=>b.score-a.score);

    $('#count').textContent = T.count(list.length, tipo==='azienda'?T.biz:T.priv);
    render(list, prio);
  }

  function why(c, prio){
    if(c.canoneEff===0 && prio==='costo') return T.whyZero;
    if(prio==='interessi' && c.deposito) return T.whyInt(num(c.deposito));
    if(prio==='digitale') return T.whyApp;
    if(prio==='filiale' && c.filiale>=4) return T.whyBranch;
    return tr(c.extra) || tr(c.note) || '';
  }

  function card(c,i,prio){
    const rating = c.rating ? `· <span class="stars">${'★'.repeat(Math.round(c.rating))}${'☆'.repeat(5-Math.round(c.rating))}</span> ${num(c.rating)} ${T.on} ${num(c.recensioni)} ${T.reviews}` : (c.ratingApp ? `· App ${num(c.ratingApp)}/5` : '');
    const src = (c.fonte && c.fonte.length) ? `<div class="src">${T.verified} ${c.verificato} · ${c.fonte.slice(0,2).map((u,k)=>`<a href="${u}" target="_blank" rel="noopener nofollow">${T.source} ${k+1}</a>`).join(' · ')}</div>` : '';
    const cond = c.condizioneCanone ? `<div class="cond">${c.condizioneCanone}</div>` : '';
    return `<article class="acc ${i===0?'top1':''}">
      <div class="pos">${i+1}</div>
      <div>
        ${i===0?`<span class="flag">${T.best}</span>`:''}
        <h3>${c.nome}</h3>
        <div class="type">${c.banca} ${rating}</div>
        <div class="facts">
          <div class="fact"><b>${show(c.canoneEff,true)}</b><span>${T.fee}</span></div>
          <div class="fact"><b>${show(c.bonifico,true)}</b><span>${T.transfer}</span></div>
          <div class="fact"><b>${show(c.prelievoAltre,true)}</b><span>${T.atm}</span></div>
          <div class="fact"><b>${c.deposito===null||c.deposito===undefined?T.na:num(c.deposito)+'%'}</b><span>${T.dep}</span></div>
        </div>
        ${cond}
        <div class="why">${why(c,prio)}</div>
        ${src}
      </div>
      <div class="score">
        <div class="big">${c.score}<sup>/100</sup></div>
        <small>${T.score}</small>
        <div class="meter"><i style="width:${c.score}%"></i></div>
        <div class="cost">${money(c.costo)}<small>${T.yearly}</small></div>
        <small>+${money(c.interessi)} ${T.interest}</small>
      </div>
    </article>`;
  }

  function render(list, prio){
    if(!list.length){ $('#results').innerHTML = `<p class="note">${T.noResults}</p>`; return; }
    const free = premium ? list : list.slice(0,FREE);
    const rest = premium ? [] : list.slice(FREE);
    let html = free.map((c,i)=>card(c,i,prio)).join('');
    if(rest.length){
      html += `<div class="paywall"><div><h3>${T.more(rest.length)}</h3><p>${T.moreTxt}</p></div>
        <button class="btn btn-signal" id="goPremium">${T.cta}</button></div>`;
      html += `<div class="locked">${rest.map((c,i)=>card(c,i+FREE,prio)).join('')}</div>`;
    }
    $('#results').innerHTML = html;
    const b = $('#goPremium');
    if(b) b.onclick = ()=>{ if(confirm(T.confirm)){ premium=true; store.set('cr_premium','1'); compute(); } };
  }

  function setMarket(m){
    market = MARKETS[m] ? m : (DEFAULT_BY_LANG[LANG] || 'IT');
    const sel = $('#market'); if(sel) sel.value = market;
    const bar = document.querySelector('.demo');
    if(bar) bar.textContent = M().real ? T.real(M().verificato) : T.demo;
    compute();
  }

  // selettore mercato
  const sel = $('#market');
  if(sel){
    sel.innerHTML = Object.keys(MARKETS).map(k=>`<option value="${k}">${tr(MARKETS[k].name)}</option>`).join('');
    sel.addEventListener('change', e=>{ store.set('cr_market', e.target.value); setMarket(e.target.value); });
  }
  document.querySelectorAll('#filters input, #filters select:not(#market)').forEach(el=>el.addEventListener('input',compute));

  // ordine di scelta: ?market= > scelta salvata > paese dall'IP > lingua della pagina
  const forced = (q.get('market')||'').toUpperCase() || store.get('cr_market');
  if(forced && MARKETS[forced]) { setMarket(forced); }
  else {
    setMarket(DEFAULT_BY_LANG[LANG] || 'IT');
    fetch('/contoradar/api/geo').then(r=>r.json()).then(g=>{ if(g && g.country && MARKETS[g.country] && g.country!==market) setMarket(g.country); }).catch(()=>{});
  }
})();
