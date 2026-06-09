const produto = []

let contador = 0

qtdProduto = Number(prompt("Qual vai ser quantidade de produtos que você irá comprar?"));

do {
    produto[contador] = prompt("Qual o produto comprado?");
    contador++;
} while (contador != qtdProduto);

contador = 0

do {
    alert("Produto: " + produto[contador]);
    contador++;
} while (contador != qtdProduto);