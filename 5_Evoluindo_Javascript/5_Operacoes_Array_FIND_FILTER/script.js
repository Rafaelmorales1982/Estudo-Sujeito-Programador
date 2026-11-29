// FIND 
let listagem = [5, 6, 'José', 2, 'Matheus', 'José Morales'];

let buscar= listagem.find((item) =>{
  return item === 'José'
    // return console.log('Item encontrado: ' + item);
  
})

console.log(buscar)



// FILTER

let nomes = ['Matheus', 'Ana', 'José', 'Ricardo Silva', 'Sujeito Programador'];
let resultado = nomes.filter((item)=>{
return item === 'Ana';
})

console.log(resultado)