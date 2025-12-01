// Exemple simple d'utilisation du module `generate-password` pour créer
// un mot de passe aléatoire. Ce module propose plusieurs options pour
// personnaliser la longueur et les types de caractères inclus.

// Import du générateur de mots de passe
var generator = require('generate-password');

// Génération d'un mot de passe avec options :
// - `length` : longueur du mot de passe
// - `numbers` : inclure des chiffres
// - `symbols` : inclure des caractères spéciaux
// Vous pouvez ajouter `uppercase`, `lowercase`, `excludeSimilarCharacters`, etc.
var password = generator.generate({
	length: 10,
	numbers: true,
	symbols: true,
});

// Affichage du mot de passe généré dans la console. En contexte réel,
// évitez d'afficher des mots de passe en clair et stockez-les de manière
// sécurisée (hashing, gestion de secrets, etc.).
console.log(password);