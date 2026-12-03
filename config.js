// ============================================================
//  🎁 CONFIGURATION DU CADEAU : c'est ici que tu personnalises
// ============================================================
window.NOEL = {
  // Message affiché tout à la fin, sous le code (vide = pas de message)
  messageFinal: "",

  // Messages surprises entre deux couches, dans l'ordre (les mêmes pour tout le monde).
  // Vide = pas de message. Un message peut être un texte, ou { texte, de, image }.
  messagesParDefaut: [],

  // Les mini-jeux, dans l'ordre, entre le déballage et la découverte du code.
  // Disponibles : "rennes" 🦌, "traineau" 🛷, "hotte" 🧺, "clochettes" 🔔,
  //               "secouer" 📦, "poupee" 🪆, "bougie" 🕯️
  jeux: ["rennes", "traineau", "hotte"],

  // Les joueurs, dans l'ordre d'affichage des boutons.
  //   nom   : le prénom affiché sur le bouton
  //   codeSecret : le code écrit sur son VRAI cadeau, brouillé pour qu'on ne puisse pas le lire ici.
  //                Pour brouiller un nouveau code, ouvre l'appli avec ?test&encode=TONMOT
  joueurs: [
    { nom: "Sylvie",  codeSecret: "LS1iJSQneSo=" },
    { nom: "Gilles",  codeSecret: "ITB/Iw==" },
    { nom: "Anouk",   codeSecret: "PCBjMTM3" },
    { nom: "Pablo",   codeSecret: "PixjNy4mZCE=" },
    { nom: "Esther",  codeSecret: "rexuJTM2eCY5" },
    { nom: "Charles", codeSecret: "rexhMS8=" },
    { nom: "Laure",   codeSecret: "JqakIiggfiA7" },
    { nom: "Lia",     codeSecret: "PCBjPiQ=" },
    { nom: "Benoit",  codeSecret: "IiR9OS8=" },
  ],
};
