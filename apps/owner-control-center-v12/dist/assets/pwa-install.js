(() => {
  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js", { scope: "/" }).catch(() => {});
    }, { once: true });
  }

  const installButton = document.getElementById("pwa-install");
  if (!installButton) return;

  let pendingInstall = null;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    pendingInstall = event;
    installButton.hidden = false;
  });

  installButton.addEventListener("click", async () => {
    if (!pendingInstall) return;
    pendingInstall.prompt();
    await pendingInstall.userChoice;
    pendingInstall = null;
    installButton.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    pendingInstall = null;
    installButton.hidden = true;
  });
})();
