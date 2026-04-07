var notas = [5.6, 7.6, 8.9];
console.log(notas)

console.log(notas[0])
console.log(notas[1])
console.log(notas[2])


// Provocar erro de 'out of bounds'
console.log(notas[3]) // undefined

// percorrer o vetor
console.log('Laço percorrendo')
var contador;
for (contador = 0; contador < 3; contador++){
    console.log(notas[contador])

}

// percorrendo mais moderno 
notas.forEach (obj => console.log(obj))