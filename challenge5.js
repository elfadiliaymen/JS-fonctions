//Nombres pairs uniquement

function produitTableau(tab) {
  let pairs = [];
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] % 2 == 0) {
      pairs[pairs.length] = tab[i];
    }
  }
  return pairs;
}

console.log(produitTableau([1, 5, 4, 8, 2, 3, 20]));
