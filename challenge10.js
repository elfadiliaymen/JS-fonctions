//Supprimer les doublons
function supprimerDoublons(tab) {
  let newTab = [];
  for (let i = 0; i < tab.length; i++) {
    if (!newTab.includes(tab[i])) {
      newTab[newTab.length] = tab[i];
    }
  }
  return newTab;
}
console.log(supprimerDoublons([1, 5, 3, 8, 4, 1, 3, 8]));
