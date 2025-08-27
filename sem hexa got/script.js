// script.js

// Selecionando o botão e o contador de itens no carrinho
const botaoAcessar = document.querySelector('.acessar');
const contadorItens = document.getElementById('item-count');

// Inicializando contador de itens
let itensNoCarrinho = 0;

// Função que aumenta o contador quando o botão é clicado
botaoAcessar.addEventListener('click', () => {
    itensNoCarrinho += 1; // Adiciona 1 item ao carrinho
    contadorItens.textContent = itensNoCarrinho; // Atualiza o contador na tela
    alert('Você adicionou um item ao seu carrinho!'); // Exibe um alerta
});
