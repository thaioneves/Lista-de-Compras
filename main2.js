const nome = [], lanche = [], bebida = [];

let contador = 0, qtdPedido;

qtdPedido = Number(prompt("Qual a quantidade de pedidos?"));
do {
    nome [contador] = (prompt("Qual o seu nome?"));
    lanche [contador] = (prompt("Qual o lanche escolhido?"));
    bebida [contador] = (prompt("Qual a bebida escolhida"));
    contador++
} while (contador != qtdPedido);

contador = 0;

do {
    alert("Nome do cliente: " + nome[contador] +
        "\nLanche: " + lanche[contador] +
        "\nBebida: " + bebida[contador])
    contador++
} while (contador != qtdPedido);