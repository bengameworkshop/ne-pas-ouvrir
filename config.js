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
  // Disponibles : "rennes" 🦌, "traineau" 🛷, "cheminee" 🎅, "clochettes" 🔔,
  //               "secouer" 📦, "poupee" 🪆, "bougie" 🕯️
  jeux: ["rennes", "traineau", "cheminee"],

  // Les joueurs, dans l'ordre d'affichage des boutons.
  //   nom   : le prénom affiché sur le bouton
  //   codeSecret : le code écrit sur son VRAI cadeau, brouillé pour qu'on ne puisse pas le lire ici.
  //                Pour brouiller un nouveau code, ouvre l'appli avec ?test&encode=TONMOT
  joueurs: [
    { nom: "Sylvie",  codeSecret: "rex5Pyg/aA==" },
    { nom: "Gilles",  codeSecret: "Ojdss+89aC4g" },
    { nom: "Anouk",   codeSecret: "KCliMy49" },
    { nom: "Pablo",   codeSecret: "PCBjPiQ=" },
    { nom: "Esther",  codeSecret: "IjB5OS8=" },
    { nom: "Charles", codeSecret: "PSR9OS8=" },
    { nom: "Laure",   codeSecret: "LCp4Nyg2" },
    { nom: "Lia",     codeSecret: "LSliMyk2eTsw" },
    { nom: "Benoit",  codeSecret: "KTBkIi0yYysw" },
  ],
};
