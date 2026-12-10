const status = document.getElementById('pwa-status');
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => { status.textContent = 'Mode hors connexion préparé sur cet appareil.'; }).catch(() => { status.textContent = 'Mode hors connexion indisponible.'; });
} else status.textContent = 'Mode hors connexion non pris en charge par ce navigateur.';
