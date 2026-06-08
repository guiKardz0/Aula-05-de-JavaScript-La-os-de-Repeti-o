let segredo = 50
let tentativa = 3

while(tentativa >= 1){
    let resposta = prompt(`Tente descobrir o número segreto:
Número de tentativas: ${tentativa}`)
    if(resposta == segredo){
        alert(`Parabéns, você acertou o nome da minha pessoa favorita (❤)`);
        break;
    }
    tentativa = tentativa - 1
}
if(tentativa < 1){
    alert(`Que pena... Acabaram suas tentativas
Muito orbigado por jogar. Nada te impede de tentar novamente.`)
}
alert(`Obrigado por jogar!`)