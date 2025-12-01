// Exemple très simple de serveur HTTP avec le module natif `http` de Node.js.
// Ce serveur répondra à toutes les requêtes par un court message HTML.

// NOTE: Le `require("express/lib/request")` n'est pas nécessaire ici;
// pour un serveur basique natif, seul `http` suffit. Si vous utilisez Express,
// préférez `const express = require('express')` et la création d'une app.

const http = require("http");

// Création du serveur : la fonction fournie reçoit l'objet `req` (requête)
// et `res` (réponse). Nous utilisons `res.end` pour envoyer la réponse et
// terminer la connexion.
http.createServer((req, res) => {
    // Écrire une réponse HTML simple. En production, gérez les routes
    // correctement et définissez les en-têtes (statusCode, Content-Type, etc.).
    res.end('<h1>HELLO NODE!!!!</h1>\n');
}).listen(3000);

// Le serveur écoute sur le port 3000. Ouvrez http://localhost:3000 dans
// un navigateur pour voir la réponse.