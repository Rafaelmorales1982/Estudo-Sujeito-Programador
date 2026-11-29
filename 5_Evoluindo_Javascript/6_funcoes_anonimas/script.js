// Funções anonimas -> ARROW FUNCTION
/*
() => {}

  1-Os Parâmetros, que  é por onde a função recebe os argumentos (Assim como nas funções tradicionais);
  2- 'seta' => - responsável pelo nome 'arrow'
  3- E as chaves: o bloco de código que representa o corpo da função

*/

// Função tradicional
function somar(a, b){
  let total = a + b;
  return console.log(total)
}

somar(10, 30)

// Função anonima - Arrow function 
let subtrair = (v1, v2)=>{
  let total = v1 - v2;
  console.log('Subtração: '+total)

}

subtrair(60, 30)