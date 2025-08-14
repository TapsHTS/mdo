/*
 * Script principal du site Mas des Oliviers.  
 * Gestion du menu mobile, des animations et enregistrement du service worker.
 */

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const navList = document.querySelector('nav ul');
  const burgerLines = document.querySelectorAll('.burger-line');

  // Ouverture/fermeture du menu mobile
  burger?.addEventListener('click', () => {
    navList?.classList.toggle('open');
    burger.classList.toggle('opened');
    // Animation des lignes du burger pour se transformer en croix
    burgerLines.forEach((line, index) => {
      line.classList.toggle(`line-${index + 1}-opened`);
    });
  });

  // Enregistrement du service worker pour le mode hors ligne
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('service-worker.js')
        .catch((err) => console.error('Service worker registration failed:', err));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Gestion de l'écran de chargement et des transitions entre pages.    */
  /* ------------------------------------------------------------------ */

  // Masquer progressivement l'écran de chargement et afficher la page lorsque
  // tout le contenu est chargé. On attend l'événement load pour être sûr que
  // les images et styles sont prêts.
  window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      loadingScreen.style.transition = 'opacity 0.4s ease';
      loadingScreen.style.opacity = '0';
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 400);
    }
    // Rendre visible le contenu de la page après le chargement
    document.body.style.opacity = '1';
  });

  // Appliquer un style initial pour un fade‑in naturel
  document.body.style.opacity = '0';

  // Ajout d'une transition de sortie lors du clic sur un lien interne.
  // Les liens avec cible _blank, mailto ou ancre sont ignorés.
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (href.startsWith('#') || href.startsWith('mailto:') || link.hasAttribute('target')) return;
    link.addEventListener('click', (e) => {
      // Empêcher la navigation immédiate
      e.preventDefault();
      // Ajoute la classe pour déclencher l'animation CSS
      document.body.classList.add('page-transition');
      // Naviguer après l'animation
      setTimeout(() => {
        window.location.href = href;
      }, 300);
    });
  });

  /* ------------------------------------------------------------------ */
  /* Lightbox pour agrandir les images                                    */
  /* ------------------------------------------------------------------ */

  // Création de l'overlay lightbox une seule fois et ajout au DOM
  const lightbox = document.createElement('div');
  lightbox.classList.add('lightbox-overlay');
  lightbox.innerHTML =
    '<button class="close-btn" aria-label="Fermer">&times;</button>' +
    '<img src="" alt="Image agrandie">';
  document.body.appendChild(lightbox);
  const lightboxImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.close-btn');

  // Fonctions d'ouverture et de fermeture
  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('open');
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
  }
  closeBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    closeLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Ajouter un pointeur et un gestionnaire de clic à toutes les images des galeries
  document.querySelectorAll('.gallery-grid img, .gallery-horizontal img, .card-img img').forEach((img) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      openLightbox(img.src);
    });
  });
});