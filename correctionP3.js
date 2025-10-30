const prompt = require("prompt-sync")();

//Définition des paramètres du joueur : Nom - Points de vie - leurs Attaques et les paramètres de chacunes d'elles
let choice = null;
let player = {
  name: "Guerier du feu",
  pv: 50,
  atks: [
    { name: "frappe rapide", power: -10, precision: 2 },
    { name: "soin", power: 15, precision: 3 },
    { name: "coup puissant", power: -20, precision: 3 },
    { name: "frappe devastatrice", power: -30, precision: 4 },
  ],
};

//Définition des paramètres de l'adversaire (ordinateurs) : Nom - Points de vie - Attaques et paramètres de chacunes d'elles (nom, puissance et précision)
let cpu = {
  name: "Sombre lutin",
  pv: 50,
  atks: [
    { name: "frappe rapide", power: -10, precision: 2 },
    { name: "soin", power: 15, precision: 3 },
    { name: "coup puissant", power: -20, precision: 3 },
    { name: "frappe devastatrice", power: -30, precision: 4 },
  ],
};

// Choix de l'attaque par le joueur : Affichage des attaques possibles - saisie et gestion des erreurs - retourne l'objet player.atks dont l'index correspond à la saisie de l'utilisateur - 1 (gestion de l'affichage sans 0 dans les choix)
function choiceAtk() {
  let choice = "";
  for (let i = 0; i < player.atks.length; i++) {
    console.log(i + 1 + ") " + player.atks[i].name);
  }
  choice = parseInt(prompt("choisi une attaque"));
  while (choice <= 0 || choice > 4) {
    choice = parseInt(prompt("tu t'es trompé choisi une attaque"));
  }
  return player.atks[choice - 1];
}

// Choix aléatoire de l'attaque par l'ordinateur : affichage du nom de l'attaque en fonction du tirage aléatoire. Retourne l'objet cpu.atks dont l'index correspond au tirage aléatoire.

function cpuChoice() {
  let random = randomize(0, cpu.atks.length - 1);
  console.log(cpu.name + " a choisis " + cpu.atks[random].name);

  return cpu.atks[random];
}

// Fonction de tirage aléatoire : elle prend 2 paramètres un min et un max et retourne une valeur arrondie entre ces deux valeurs.

function randomize(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

// Fonction attaque (pour les deux joueurs) : elle prend atk cible et lanceur en paramètres. Si la valeur de la fonction randomize est égale à la précision l'attaque réussit sinon elle échoue. Si la puisssance de l'attaque est supérieure à 0 on applique l'attaque au lanceur sinon on l'applique à la cible.

function attaque(atk, cible, lanceur) {
  if (atk.precision == randomize(1, atk.precision)) {
    if (atk.power > 0) {
      console.log(lanceur.name + " s'est soigné");
      lanceur.pv += atk.power;
    } else {
      console.log(cible.name + " s'est pris " + atk.power + " degat");
      cible.pv += atk.power;
    }
  } else {
    console.log(lanceur.name + " a raté son attaque");
  }
}

// Affiche les points de vie des joueurs
function displayStatus() {
  console.log(`${player.name} a ${player.pv}`);
  console.log(`${cpu.name} a ${cpu.pv}`);
}

//Déroulement du jeu
while (cpu.pv > 0 && player.pv > 0) {
  // Affichage points de vie
  displayStatus();
  // Utilisation de la fonction d'attaque pour définir la variable choice
  choice = choiceAtk();
  // Utilisation de la fonction attaque pour définir le résultat des attaques sélectionnées. Si les points de vie des joueurs tombent à 0 ou en dessous le jeu s'arrête.
  // Il y a deux séquences celle du joueur puis celle de l'ordinateur.
  attaque(choice, cpu, player);
  if (cpu.pv <= 0) {
    break;
  }
  choice = cpuChoice();
  attaque(choice, player, cpu);
}

// Désignation du gagnant
if (player.pv > 0) {
  console.log("gagner");
} else {
  console.log("perdu");
}
