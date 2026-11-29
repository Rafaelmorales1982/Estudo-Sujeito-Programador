// Facilitadores - INCLUDES, ENDSWITH, STATSWITH
let nomes = ["Matheus", "Lucas", "Jose"];

console.log(nomes.includes("Lucas"));

let nomes2 = ["Rafael", "Morales", "Elaine"];
if (nomes2.includes("Rafael")) {
  console.log("Esta na lista");
} else {
  console.log("Não esta na lista");
}

let nome3 = 'Rafael'
console.log(nome3.startsWith('Raf'));
console.log(nome3.endsWith('l'));