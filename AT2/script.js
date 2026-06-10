let idades = []
let contador = 0

while (contador < 7) {
    idades[contador] = parseInt(prompt("Digite uma idade:"))
    contador++
}

contador = 0

while (contador < 7) {
    if (idades[contador] > 25) {
        alert("Pessoa acima de 25 anos na posição: " + contador)
    }

    contador++
}