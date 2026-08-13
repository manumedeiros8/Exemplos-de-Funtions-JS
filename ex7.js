function calcularFrete(valorCompra, taxa) {
    let valorFrete = (valorCompra * taxa) / 100;

    return valorFrete;
}

let frete = calcularFrete(180, 8);

console.log(`Valor do frete: R$ ${frete}`);
