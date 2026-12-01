if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/contoradar/sw.js', {scope:'/contoradar/'}).catch(()=>{}); }
let deferred;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferred = e;
  const box = document.getElementById('install'); if (box) box.classList.add('show');
});
document.addEventListener('click', async e => {
  const l = e.target.closest && e.target.closest('.lang a');
  if (l) { try { localStorage.setItem('cr_lang', l.dataset.lang); } catch(_){} }
  if (e.target && e.target.id === 'installBtn' && deferred) {
    deferred.prompt(); await deferred.userChoice; deferred = null;
    document.getElementById('install').classList.remove('show');
  }
});
