// Haartrend Michaela Rademacher — Ruppertsberg
// Editorial single-page website.
// Hinweis: das Design ist vollständig statisch (HTML + CSS).
// Diese Datei ist als Platzhalter angelegt, falls später kleine
// Interaktionen ergänzt werden sollen (z.B. ein Lazy-Load der Bilder,
// ein Akkordeon für die Preisliste oder ein Sprachumschalter).

(() => {
  'use strict';

  // Beispiel: Telefonnummer-Klick zählen (rein lokal, kein Tracking).
  document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
    el.addEventListener('click', () => {
      console.info('[Haartrend] Anruf gestartet:', el.getAttribute('href'));
    });
  });

  // Beispiel: aktuelles Jahr im Colophon automatisch setzen, falls
  // ein Element <span data-year></span> existiert.
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
