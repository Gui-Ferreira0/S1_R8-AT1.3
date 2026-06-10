let idades = []
let contador = 0
let soma = 0
let media

while (contador < 8) {
    idades[contador] = parseInt(prompt("Digite uma idade:"))
    soma = soma + idades[contador]
    contador++
}

media = soma / 8

alert("A média das idades é: " + media)