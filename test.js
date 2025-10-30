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

console.log(attaque());
