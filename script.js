const historia = document.getElementById('historia');
const opcao1 = document.getElementById('opcao1');
const opcao2 = document.getElementById('opcao2');

let fase = 1;

function avancarHistoria(escolha) {
    if (fase === 1) {
        if (escolha === 1) {
            historia.textContent = "Você entra na floresta. Encontra uma árvore com um símbolo estranho. A pista diz: 'O tesouro está na direção que o sol nasce.'";
            opcao1.textContent = "Siga para o leste";
            opcao2.textContent = "Volte para a praia";
            fase = 2;
        } else {
            historia.textContent = "Você explora a caverna. A maré está subindo e você deve ser rápido. No fundo, há uma rachadura na parede.";
            opcao1.textContent = "Tente cavar na rachadura";
            opcao2.textContent = "Nade para fora rapidamente";
            fase = 3;
        }
    } else if (fase === 2) {
        if (escolha === 1) {
            historia.textContent = "Você seguiu para o leste e encontrou o baú do tesouro! Parabéns, você é um mestre do código!";
            opcao1.style.display = 'none';
            opcao2.style.display = 'none';
        } else {
            historia.textContent = "Você volta para a praia e decide começar de novo. Fim do jogo.";
            opcao1.style.display = 'none';
            opcao2.style.display = 'none';
        }
    } else if (fase === 3) {
        if (escolha === 1) {
            historia.textContent = "Você encontrou o baú do tesouro dentro da rachadura! Parabéns, você é um mestre do código!";
            opcao1.style.display = 'none';
            opcao2.style.display = 'none';
        } else {
            historia.textContent = "A maré subiu e você ficou preso. Fim do jogo.";
            opcao1.style.display = 'none';
            opcao2.style.display = 'none';
        }
    }
}

opcao1.addEventListener('click', () => avancarHistoria(1));
opcao2.addEventListener('click', () => avancarHistoria(2));