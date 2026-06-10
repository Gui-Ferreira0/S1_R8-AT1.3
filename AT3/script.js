let numeros = []
let contador = 0
let vetorCompleto = ""

while (contador < 15) {
    numeros[contador] = parseInt(prompt("Digite um número:"))
    contador++
}

// Mostrar todo o vetor aqui
contador = 0

while (contador < 15) {
    vetorCompleto = vetorCompleto + numeros[contador] + " "
    contador++
}

alert("Vetor: " + vetorCompleto)

// Mostra onde estao os multiplos de 10
contador = 0

while (contador < 15) {
    if (numeros[contador] % 10 == 0) {
        alert("Múltiplo de 10 na posição: " + contador)
    }

    contador++
}