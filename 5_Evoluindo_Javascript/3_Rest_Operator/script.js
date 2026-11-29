//Rest Operator


// Função normal com parâmetros
function convidados(primeiroNome, segundoNome, terceiroNome){
    console.log('Seja bem vindo todos convidados');
    console.log(primeiroNome);
    console.log(segundoNome);
    console.log(terceiroNome);
}


convidados('Rafael','Rodrigo','Felipe');


// Função com REST OPERATOR ...nomes [spread ... convert para array chamado REST OPERATOR]

function listaConvidados(...nomes){
    console.log('Seja bem vindo todos convidados');
    console.log(nomes)
}

listaConvidados('Elaine','Laura','Morales');

// Sorteador de números utilizando REST OPERATOR
function sorteador(...numeros){
    console.log(numeros)
    let numeroGerado = Math.floor(Math.random() * numeros.length);
    console.log('Número gerador foi: ' + numeros[numeroGerado])
}

sorteador(1, 4, 5, 15, 25, 90, 55, 34)