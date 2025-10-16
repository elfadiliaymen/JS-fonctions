//Somme d’un tableau :

function sommeTableau(tab) {
  let s = 0;
  for (let i = 0; i < tab.length; i++) {
    s = s + tab[i];
  }
  return s;
}
console.log(sommeTableau([1, 1, 1, 1, 1]));
