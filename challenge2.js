//Maximum dans un tableau :

function maxTableau(tab) {
  let max = tab[0];
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] > max) {
      max = tab[i];
    }
  }
  return max;
}
console.log(maxTableau([2, 3, 8, 1]));
