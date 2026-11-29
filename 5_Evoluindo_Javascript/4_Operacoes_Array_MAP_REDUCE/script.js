// MAP = PERCORRER TODA ARRAY

let lista = ['Rafael','Luana','Laura','Elaine'];

lista.map((item, index) =>  {
  console.log(`Nome: ${item} posição: ${index}`)


})

// Reduce = o reduce busca reduzir um array - também pode fazer cáculos

let numeros = [5, 3, 2, 5];
let total = numeros.reduce((acumulador, numero, indice, original)=>{

  console.log(`${acumulador} - total até o momento`);
  console.log(`${numero} - valor atual`);
  console.log(`${indice} - indice`);
  console.log(`${original} - array original`);
  console.log('==========================================');

  return acumulador += numero;
})

console.log('Total do reduce: ' + total);