/* PINSHOT a déménagé : le service worker de fin de service de l'ancienne adresse. Le navigateur d'un joueur déjà venu le
   prend à la place de l'ancien (il vérifie sw.js à chaque ouverture) : il vide le cache du jeu et se désinstalle. Il ne
   répond à aucune requête : tout va au réseau, donc à la page de bascule. Il ne recharge aucune page ouverte (une partie
   en ligne en cours n'est pas coupée) : la prochaine ouverture arrive sur la page de bascule. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.delete("pinshot").catch(function () { return false; })
    .then(function () { return self.registration.unregister(); }));
});
