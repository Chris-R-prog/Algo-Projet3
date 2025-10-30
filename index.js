const prompt = require("prompt-sync")();

let guerrierDeFeu = { PV: 50, name: "Guerrier de Feu" };
let sombreLutin = { PV: 50, name: "Sombre Lutin" };

const attacks = [
  { name: "Frappe Rapide", power: -10, success: 50 },
  { name: "Soin Leger", power: 15, success: 33.33 },
  { name: "Coup Puissant", power: -20, success: 33.33 },
  { name: "Frappe Dévastatrice", power: -30, success: 25 },
];

let player = guerrierDeFeu;
let opponent = sombreLutin;
let round = "";
let choice = 0;

function attacksChoice(player) {
  if (player === guerrierDeFeu) {
    console.log("");

    console.log("Quelle attaque souhaitez-vous lancer ?");

    for (let i = 0; i < attacks.length; i++) {
      console.log(`${i + 1} — ${attacks[i].name}`);
    }
    choice = parseFloat(prompt("Saisissez le numéro de votre attaque : "));
    while (choice !== 1 && choice !== 2 && choice !== 3 && choice !== 4) {
      console.log("Veuillez saisir un chiffre valide entre 1 et 4 :)");
      choice = parseFloat(prompt("Saisissez le numéro de votre attaque : "));
    }
    return choice;
  } else {
    choice = Math.floor(Math.random() * 4 + 1);
    return choice;
  }
}

function attack(player, opponent, choice) {
  choice = choice - 1;
  console.log("");
  console.log(`${player.name} lance ${attacks[choice].name}`);
  console.log("");
  let successProbability = Math.floor(Math.random() * 101);
  if (successProbability <= attacks[choice].success) {
    if (attacks[choice] !== attacks[1]) {
      console.log("Action réussie");
      console.log(`Points de vie de ${opponent.name} : ${opponent.PV}`);
      console.log(
        `L'attaque ${attacks[choice].name} fait ${attacks[choice].power} points de dégats.`
      );
      opponent.PV += attacks[choice].power;
    } else {
      console.log("Action réussie");
      console.log(`Points de vie de ${player.name} : ${player.PV}`);
      console.log(
        `Le sort ${attacks[choice].name} rend ${attacks[choice].power} points de vie.`
      );
      player.PV += attacks[choice].power;
    }
  } else {
    console.log("L'action a échoué");
  }
}

console.log(
  `Vous êtes "${guerrierDeFeu.name}" un combattant parcourant ce monde pour gagner Gloire et Richesse en défendant ses habitant contre les créatures du mal.`
);
console.log(
  `Des villageois vous ont prévenu qu'une créature des ténèbres sème la désolation dans les environs. Vous l'avez cherché pendant plusieurs jours et vous vous retrouvez enfin face à lui. Que faites-vous ?`
);
console.log("");
while (guerrierDeFeu.PV > 0 && sombreLutin.PV > 0) {
  attacksChoice(player);
  attack(player, opponent, choice);
  console.log("");
  if (guerrierDeFeu.PV <= 0) {
    console.log(
      `Votre bravoure n'aura pas suffi Guerrier de Feu. Le métier des armes est impitoyable et vous avez perdu le combat...`
    );
    break;
  } else if (sombreLutin.PV <= 0) {
    console.log(
      `Votre bravoure est récompensée par une victoire méritée, vous avez vaincu Guerrier de Feu !`
    );
    break;
  }
  console.log(`Points de vie de ${player.name} : ${player.PV}`);
  console.log(`Points de vie de ${opponent.name} : ${opponent.PV}`);
  round = player;
  player = opponent;
  opponent = round;
  console.log("");
  console.log("************************");
  console.log(`${player.name} joue...`);
  console.log("************************");
}
