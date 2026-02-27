const calcularDados = function(peso, altura){
    pesoPessoa = Number(peso)
    alturaPessoa = Number(altura)

    let resultado = (pesoPessoa / (altura * altura))
    return resultado.toFixed(2)
}


const identificarStatus = function(imc){
    let imcPessoa = Number(imc)
    let status

    if(imcPessoa < 18.5){
        status = 'Abaixo do peso'
    }else if(imcPessoa >= 18.5 && imcPessoa <= 24.9){
        status = 'Peso normal'
    }else if(imcPessoa >= 25 && imcPessoa <= 29.9 ){
        status = 'Sobrepesso'
    }else if(imcPessoa >= 30 && imcPessoa <= 34,9){
        status = 'Obesidade 1'
    }else if( imcPessoa >= 35 && imcPessoa < 39,9){
        status = 'Obesidade 2'
    }else if(imcPessoa >= 40){
        status = 'Obesidade 3'
    }

    return status

}




module.exports = {
    calcularDados,
    identificarStatus
}