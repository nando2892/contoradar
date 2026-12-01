// Prima visita alla home italiana: porta alla lingua giusta in base al paese (IP) o alla lingua del browser.
(function(){
  try { if (localStorage.getItem('cr_lang')) return; } catch(e) { return; }
  if (/[?&]nolang/.test(location.search)) return;
  const go = c => { try{localStorage.setItem('cr_lang', c)}catch(e){}; if (c==='fr') location.replace('/contoradar/fr/'); else if (c==='en') location.replace('/contoradar/en/'); };
  const byCountry = cc => cc==='IT'||cc==='SM'||cc==='VA' ? 'it' : (['FR','BE','LU','MC'].includes(cc) ? 'fr' : 'en');
  const byLang = () => { const l=(navigator.language||'it').slice(0,2); go(l==='fr'?'fr':(l==='it'?'it':'en')); };
  fetch('/contoradar/api/geo').then(r=>r.ok?r.json():null).then(g=>{
    if (g && g.country) go(byCountry(g.country)); else byLang();
  }).catch(byLang);
})();
