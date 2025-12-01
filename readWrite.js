// Ce fichier montre des opérations de base en lecture/écriture avec l'API
// `fs` (File System) de Node.js en utilisant les fonctions asynchrones
// basées sur des callbacks.

const fs = require("fs");

// Écriture asynchrone dans `welcome.txt` : si le fichier n'existe pas,
// il sera créé. Le callback reçoit une erreur en premier argument si besoin.
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  // En cas d'erreur, l'afficher ; sinon confirmer la création/écriture.
  err ? console.log(err) : console.log("file created successfully!");
});

// Lecture asynchrone du fichier en UTF-8. Le callback reçoit `(err, data)`.
fs.readFile("welcome.txt", "utf8", (err, data) => {
  // Si erreur (par ex. fichier inexistant), l'afficher. Sinon afficher le contenu.
  err ? console.log(err) : console.log(data);
});
