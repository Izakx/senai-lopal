
let valor = Number(prompt("Digite o valor: "));

if (valor <= 100 ) {
    alert("Sem descontos")
} else if (valor <= 299.99) {
    let desconto = valor * 0.1
    let valor_total = valor - desconto
    alert(valor_total)
} else if (valor <= 499.99) {
    alert(valor * 0.80)
} else (valor > 499.99)
    alert(valor * 0.70)

    
