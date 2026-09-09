
let valor = Number(prompt("Digite o valor: "));
let desconto = Number(prompt("Digite o desconto: "));

if (desconto < 0 || desconto > 100) {
    alert("Desconto inválido");
} else {
    let desconto_aplicado = desconto / 100
    let valor_total = valor - (valor * desconto_aplicado)

    alert("Valor final: " + valor_total);
}