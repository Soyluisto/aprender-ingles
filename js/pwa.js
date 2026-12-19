// Instalación como app (PWA): registra el service worker y muestra el botón "Instalar app".
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

const standalone = () =>
  matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

let deferred = null;
const btn = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault(); // en vez del mini-aviso de Chrome, usamos nuestro botón
  deferred = e;
  if (btn && !standalone()) btn.hidden = false;
});

btn?.addEventListener("click", async () => {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice;
  deferred = null;
  btn.hidden = true;
});

window.addEventListener("appinstalled", () => { deferred = null; if (btn) btn.hidden = true; });
