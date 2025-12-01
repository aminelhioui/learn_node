// Ce fichier montre un exemple basique d'envoi d'e-mail avec Node.js
// en utilisant le module `nodemailer`.
// ATTENTION: Les identifiants en dur (email/mot de passe) sont dangereux
// en production. Utilisez des variables d'environnement ou un service
// de gestion de secrets pour protéger vos informations d'authentification.

// Import du module nodemailer qui fournit des fonctions pour envoyer des e-mails
let nodemailer = require('nodemailer');

// Configuration du transporteur SMTP. Ici l'exemple utilise le service Gmail.
// `createTransport` accepte différentes options selon le fournisseur.
// Remplacer `user` et `pass` par vos identifiants ou utiliser des variables
// d'environnement (process.env.EMAIL, process.env.PASS).
let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'youremail@gmail.com', // adresse expéditrice
    pass: 'yourpassword' // mot de passe ou token d'application
  }
});

// Objet décrivant l'e-mail à envoyer : expéditeur, destinataire, sujet et texte.
// Vous pouvez ajouter `html` pour un contenu riche, `cc`, `bcc`, et des pièces jointes.
let mailOptions = {
  from: 'youremail@gmail.com', // adresse "From"
  to: 'myfriend@yahoo.com', // destinataire (ou liste de destinataires)
  subject: 'Sending Email using Node.js', // sujet du message
  text: 'That was easy!' // contenu texte simple
};

// Envoi du mail avec gestion basique des erreurs : la callback reçoit
// `error` si l'envoi échoue et `info` contenant des informations sur l'envoi.
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    // En cas d'erreur, l'afficher dans la console. En production, loggez
    // de façon structurée et alertez si nécessaire.
    console.log(error);
  } else {
    // `info.response` contient la réponse du serveur SMTP.
    console.log('Email sent: ' + info.response);
  }
});