//Moyenne des notes

function moyenne(tab) {
  let s = 0;
  let m = 0;

  for (let i = 0; i < tab.length; i++) {
    s = s + tab[i];
  }
  m = s / tab.length;
  return m;
}

console.log(moyenne([2, 4, 3]));
