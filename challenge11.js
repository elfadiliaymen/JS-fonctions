//Table de multiplication avec tableau

function tableMultiplication(n) {
  let tm = [];
  for (let i = 1; i <= 10; i++) {
    tm[tm.length] = n * i;
  }
  return tm;
}

console.log(tableMultiplication(3));
