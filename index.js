function ranking(vitorias, derrotas){
    let saldoVitorias = vitorias - derrotas
    let nivel = ""

    if (saldoVitorias <= 10){
        nivel = "Ferro"
    } else if (saldoVitorias <=20){
        nivel = "Bronze"
    } else if (saldoVitorias <=50){
        nivel = "Prata"
    } else if (saldoVitorias <= 80){
        nivel = "Ouro"
    } else if (saldoVitorias <= 90){
        nivel = "Diamante"
    } else if (saldoVitorias <= 100){
        nivel = "Lendário"
    } else {
        nivel = "Imortal"
    }

    let mensagemFinal = `O Herói tem de saldo de ${saldoVitorias} vitórias e está no nível ${nivel}`
    return mensagemFinal
}

let resultado = ranking(8, 50)
console.log(resultado)
