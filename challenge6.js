//Produit des éléments

function produitTableau(tab) {
  let prod = 1;
  for (let i = 0; i < tab.length; i++) {
    prod *= tab[i];
  }
  return prod;
}

console.log(produitTableau([6, 2, 2]));
