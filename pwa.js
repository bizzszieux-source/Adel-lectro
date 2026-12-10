let installEvent = null;
const button = document.getElementById('pwa-install');
const status = document.getElementById('pwa-status');
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installEvent = event; });
button.addEventListener('click', async () => {
  if (installEvent) { const event = installEvent; installEvent = null; try { await event.prompt(); await event.userChoice; } catch { status.textContent = 'Installation indisponible : utilisez le menu du navigateur.'; } }
  else { alert('Sur iPhone : Safari > Partager > Sur l’écran d’accueil. Sur Android ou ordinateur : menu du navigateur > Installer l’application ou Ajouter à l’écran d’accueil, si disponible.'); }
});
function installed() { button.hidden = true; }
window.addEventListener('appinstalled', installed);
if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) installed();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => { status.textContent = 'Mode hors connexion préparé sur cet appareil.'; }).catch(() => { status.textContent = 'Mode hors connexion indisponible.'; });
} else status.textContent = 'Mode hors connexion non pris en charge par ce navigateur.';
