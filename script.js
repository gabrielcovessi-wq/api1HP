let personagensValidos = [];
let personagemAtual = null;
let pontuacao = 0;

// Função que chama a API
async function carregarAPI() {
    const resposta = await fetch('https://hp-api.onrender.com/api/characters');
    const dados = await resposta.json();
    
    // Filtra apenas personagens com foto e casa definida
    personagensValidos = dados.filter(p => p.image !== "" && p.house !== "");
    proximaRodada();
}

function proximaRodada() {
    document.getElementById('feedback').innerText = "";
    const indiceAleatorio = Math.floor(Math.random() * personagensValidos.length);
    personagemAtual = personagensValidos[indiceAleatorio];

    document.getElementById('foto-personagem').src = personagemAtual.image;
    document.getElementById('nome-personagem').innerText = personagemAtual.name;
}

function verificarResposta(casaEscolhida) {
    const feedback = document.getElementById('feedback');
    if (casaEscolhida === personagemAtual.house) {
        pontuacao++;
        document.getElementById('pontos').innerText = pontuacao;
        feedback.style.color = "#4ade80";
        feedback.innerText = "Acertou!";
    } else {
        feedback.style.color = "#f87171";
        feedback.innerText = `Errou! A casa correta era ${personagemAtual.house}.`;
    }
    setTimeout(proximaRodada, 1500);
}

// Inicia o jogo
carregarAPI();