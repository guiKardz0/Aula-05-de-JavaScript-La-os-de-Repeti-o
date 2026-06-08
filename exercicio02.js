alert(`Bem vindo ao tabuador5000`)

let numero = Number(prompt(`Digite o número a ser feito a tabuada:`))

for(
    let multiplicaçao = 1;
    multiplicaçao <= 10;
    multiplicaçao = multiplicaçao + 1
){
    let resultado = multiplicaçao * numero
    console.log(`Seu número multiplicado por ${multiplicaçao} é igual a: ${resultado}`);
}
