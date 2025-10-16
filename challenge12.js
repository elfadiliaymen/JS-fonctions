//Trouver les mots longs

function motsLongs(tabMots, longueur) {
  let mot = [];
  for (let i = 0; i < tabMots.length; i++) {
    if (tabMots[i].length >= longueur) {
      mot[mot.length] = tabMots[i];
    }
  }
  return mot;
}
console.log(motsLongs(["jkhj", "ddd", " rrrrrrrr", "uuuujjjuuujju"], 5));
