//Fusionner deux tableaux

function fusionner(tab1, tab2) {
  for (let i = 0; i < tab2.length; i++) {
    tab1[tab1.length] = tab2[i];
  }
  return tab1;
}

console.log(fusionner([1, 2, 3, 4], [5, 6, 7, 8, 9]));
