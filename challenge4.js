//Tableau inversé

function inverserTableau(tab) {
  let i = 0;
  let j = tab.length - 1;

  while (i < j) {
    let vide = tab[i];
    tab[i] = tab[j];
    tab[j] = vide;

    i++;
    j--;
  }
  return tab;
}

console.log(inverserTableau([1, 2, 3, 4, 5]));
