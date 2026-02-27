const readline = require('readline')
const entradaDeDados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDeDados.question('Digite Peso (em kg): ', function (peso) {
    let pesoPessoa = peso


    entradaDeDados.question('Digite a Altura (em m): ', function(altura){
        let alturaPessoa = altura

        let calculos = require('./model/calculo')

        let imc = calculos.calcularDados(pesoPessoa, alturaPessoa)
        let classificacao = calculos.identificarStatus(imc)
        
        console.log('Seu Imc é: ' + imc +' e sua classificação é: ' + classificacao)

    })

})