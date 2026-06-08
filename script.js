alert(`Bem vindo ao cálculador de média 3000`)
alert(`Primeiro algumas informações suas`)


let nome = prompt(`Digite seu Nome:`)
let idade = Number(prompt(`Digite sua idade:`))
let curso = prompt(`Informe qual curso você faz parte`)
let continuar = confirm(`Confirme suas credenciais:
Nome: ${nome}
Idade: ${idade}
Curso: ${curso} 
Deseja continuar?`)

if(continuar === true){
let nota01 = Number(prompt(`Digite a primeira nota`))
let nota02 = Number(prompt(`Digite a segunda nota`))
let nota03 = Number(prompt(`Digite a terceira nota`))
let nota04 = Number(prompt(`Digite a quarta nota`))

let resultado = (nota01 + nota02 + nota03 + nota04)/4

alert(`Sua média total é ${resultado}`)

if(resultado > 7){
    alert(`Você está aprovado.
Parabéns`)
}else if(6 <= resultado){
    alert(`Você não está aprovado ainda, mas poderá ser aprovado por conselho. Boa sorte`)
}else{
    alert(`Você está reprovado. Sinto muito`)
}}else{
    alert(`Por favor recarregue a página`)
}