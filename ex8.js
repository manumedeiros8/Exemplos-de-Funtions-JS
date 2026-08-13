function calcularPontuacao(acertos, valorPorAcerto) {
    return acertos * valorPorAcerto;
}

function verificarResultado(pontuacao) {
    if (pontuacao >= 70) {
        return 'Classificado';
    } else {
        return 'Nao classificado';
    }
}

let pontuacao = calcularPontuacao(8, 10);
let resultado = verificarResultado(pontuacao);

console.log(pontuacao);
console.log(resultado);
