//Comptage d’éléments

function compterOccurrences(tab, valeur) {
  let c = 0;
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] == valeur) {
      c = c + 1;
    }
  }
  return c;
}
console.log(compterOccurrences([1, 6, 5, 8, 1, 43, 1], 1));
