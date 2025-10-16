//Doubler les valeurs

function doubler(tab) {
  let mul = [];

  for (let i = 0; i < tab.length; i++) {
    mul[mul.length] = tab[i] * 2;
  }

  return mul;
}

console.log(doubler([2, 1, 5, 6, 7]));
