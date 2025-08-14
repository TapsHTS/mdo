/*
  Service worker simple pour mettre en cache les ressources du site Mas des Oliviers.
  Ce script permet d'accélérer le chargement et d'offrir une expérience hors ligne basique.
*/

const CACHE_NAME = 'mas-des-oliviers-v1';

// Liste des fichiers à mettre en cache à l'installation
const FILES_TO_CACHE = [
  'index.html',
  'cuisine.html',
  'chambres.html',
  'salon.html',
  'patio.html',
  'bar.html',
  'traiteur.html',
  'tarifs.html',
  'contact.html',
  'assets/css/style.css',
  'assets/js/script.js',
  // Ajout de quelques images clés pour un affichage hors ligne minimal
  'assets/images/logo.png',
  'assets/images/mas-des-oliviers-serignan-vaucluse-001.jpg',
  'assets/images/mas-panoramique.JPG'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  // Nettoie les anciens caches si besoin
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Ne gère que les requêtes GET
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(() => {
        // Fallback : renvoyer la page d'accueil en cas de panne de réseau
        return caches.match('index.html');
      });
    })
  );
});