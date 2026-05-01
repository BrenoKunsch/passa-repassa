// 1. Base de dados em formato JSON (incorporada na variável para rodar localmente sem servidor)
const questoesJSON = `[
    {
        "pergunta": "Como se diz a ação 'Cozinhar' em inglês?",
        "alternativas": ["A) To run", "B) To cook", "C) To read", "D) To write"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "Qual é a profissão de quem apaga incêndios?",
        "alternativas": ["A) Police officer", "B) Firefighter", "C) Nurse", "D) Pilot"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "O que um 'Baker' (padeiro) faz?",
        "alternativas": ["A) Bakes bread", "B) Fixes cars", "C) Sells flowers", "D) Cleans teeth"],
        "respostaCorreta": 0
    },
    {
        "pergunta": "Como se diz 'Engenheiro' em inglês?",
        "alternativas": ["A) Doctor", "B) Engineer", "C) Lawyer", "D) Mechanic"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "Traduza a ação: 'To write'.",
        "alternativas": ["A) Ler", "B) Falar", "C) Escrever", "D) Ouvir"],
        "respostaCorreta": 2
    },
    {
        "pergunta": "Qual destas ações um 'Singer' (cantor) realiza?",
        "alternativas": ["A) To dance", "B) To sing", "C) To paint", "D) To act"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "Como se diz 'Enfermeira' ou 'Enfermeiro' em inglês?",
        "alternativas": ["A) Doctor", "B) Vet", "C) Nurse", "D) Dentist"],
        "respostaCorreta": 2
    },
    {
        "pergunta": "O que significa a ação 'To travel'?",
        "alternativas": ["A) Trabalhar", "B) Estudar", "C) Viajar", "D) Correr"],
        "respostaCorreta": 2
    },
    {
        "pergunta": "Qual é o local de trabalho de um 'Scientist' (cientista)?",
        "alternativas": ["A) Hospital", "B) Laboratory", "C) School", "D) Restaurant"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "Como se diz 'Dirigir' em inglês?",
        "alternativas": ["A) To fly", "B) To swim", "C) To drive", "D) To walk"],
        "respostaCorreta": 2
    },
    {
        "pergunta": "Quem cuida da saúde dos animais (Veterinário)?",
        "alternativas": ["A) Farmer", "B) Vet", "C) Biologist", "D) Butcher"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "Traduza a profissão: 'Lawyer'.",
        "alternativas": ["A) Advogado", "B) Juiz", "C) Policial", "D) Prefeito"],
        "respostaCorreta": 0
    },
    {
        "pergunta": "Qual ação está relacionada a um 'Mechanic' (mecânico)?",
        "alternativas": ["A) To fix cars", "B) To build houses", "C) To fly planes", "D) To cut hair"],
        "respostaCorreta": 0
    },
    {
        "pergunta": "Como se diz 'Estudar' em inglês?",
        "alternativas": ["A) To sleep", "B) To study", "C) To play", "D) To work"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "Um 'Plumber' (encanador) é o profissional que...",
        "alternativas": ["A) Conserta encanamentos", "B) Pinta paredes", "C) Faz móveis", "D) Vende roupas"],
        "respostaCorreta": 0
    },
    {
        "pergunta": "Traduza a ação: 'To listen'.",
        "alternativas": ["A) Falar", "B) Cantar", "C) Ouvir", "D) Assistir"],
        "respostaCorreta": 2
    },
    {
        "pergunta": "Qual destas profissões trabalha na cozinha de um restaurante?",
        "alternativas": ["A) Waiter", "B) Chef", "C) Manager", "D) Cashier"],
        "respostaCorreta": 1
    },
    {
        "pergunta": "O que significa o verbo 'To build'?",
        "alternativas": ["A) Construir", "B) Destruir", "C) Comprar", "D) Vender"],
        "respostaCorreta": 0
    },
    {
        "pergunta": "Como se diz 'Ator' e 'Atriz' em inglês?",
        "alternativas": ["A) Actor / Actress", "B) Singer / Musician", "C) Dancer / Performer", "D) Writer / Author"],
        "respostaCorreta": 0
    },
    {
        "pergunta": "Qual é a ação principal de um 'Pilot' (piloto)?",
        "alternativas": ["A) To drive a bus", "B) To fly an airplane", "C) To ride a bike", "D) To sail a boat"],
        "respostaCorreta": 1
    }
]`;

// Parseando o JSON para um array de objetos JavaScript
const perguntas = JSON.parse(questoesJSON);

// Variáveis de controle de estado do jogo
let indicePerguntaAtual = 0;
let turnoAtual = 'A'; // Pode ser 'A' ou 'B'
let pontuacaoA = 0;
let pontuacaoB = 0;
let perguntaRespondida = false;

// Elementos do DOM
const turnIndicator = document.getElementById('turn-indicator');
const teamA = document.getElementById('team-a');
const teamB = document.getElementById('team-b');
const questionPanel = document.getElementById('question-panel');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

// Inicialização visual do turno
atualizarVisualTurno();

// Função 1: Adicionar ponto clicando na "telinha" (placar)
function addManualScore(equipe) {
    if (equipe === 'A') {
        pontuacaoA++;
        document.getElementById('score-a').innerText = pontuacaoA;
    } else {
        pontuacaoB++;
        document.getElementById('score-b').innerText = pontuacaoB;
    }
}

// Função 2 e 3: Descer janela com próxima pergunta e alternativas
// Substitua sua função showNextQuestion atual por esta:
function showNextQuestion() {
    if (indicePerguntaAtual >= perguntas.length) {
        finalizarJogo(); // Chama a nova função em vez do alert()
        return;
    }

    perguntaRespondida = false;
    const questao = perguntas[indicePerguntaAtual];
    
    questionText.innerText = questao.pergunta;
    optionsContainer.innerHTML = '';
    
    questao.alternativas.forEach((alt, index) => {
        const btn = document.createElement('button');
        btn.classList.add('option-btn');
        btn.innerText = alt;
        btn.onclick = () => checkAnswer(index, questao.respostaCorreta, btn);
        optionsContainer.appendChild(btn);
    });

    questionPanel.classList.remove('hidden');
}


// ADICIONE ESTAS DUAS FUNÇÕES NO SEU ARQUIVO JS:

// Função para encerrar o jogo e mostrar quem ganhou
function finalizarJogo() {
    const victoryScreen = document.getElementById('victory-screen');
    const winnerAvatar = document.getElementById('winner-avatar');
    const winnerName = document.getElementById('winner-name');
    const winnerScore = document.getElementById('winner-score');

    let nomeVencedor = "";
    let urlAvatarVencedor = "";

    // Verifica quem tem mais pontos
    if (pontuacaoA > pontuacaoB) {
        nomeVencedor = "Equipe A";
        urlAvatarVencedor = document.querySelector('#team-a .avatar').src;
    } else if (pontuacaoB > pontuacaoA) {
        nomeVencedor = "Equipe B";
        urlAvatarVencedor = document.querySelector('#team-b .avatar').src;
    } else {
        nomeVencedor = "EMPATE!";
        // Em caso de empate, puxa o avatar do apresentador
        urlAvatarVencedor = document.querySelector('.presenter-avatar').src; 
    }

    // Injeta as informações do campeão na tela
    winnerAvatar.src = urlAvatarVencedor;
    winnerName.innerText = nomeVencedor;
    winnerScore.innerText = `Placar Final: A (${pontuacaoA}) x B (${pontuacaoB})`;

    // Esconde o painel de pergunta e mostra a tela de vitória
    document.getElementById('question-panel').classList.add('hidden');
    victoryScreen.classList.remove('hidden-victory');

    // Dispara a festa de confetes
    dispararConfetes();
}

// Função mágica que cria o efeito de fogos/confetes usando a biblioteca externa
function dispararConfetes() {
    var duration = 5 * 1000; // 5 segundos de festa
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // Confetes saindo de dois pontos (esquerda e direita)
        confetti(Object.assign({}, defaults, { 
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
}

// Função 3: Verificar resposta e marcar Verde/Vermelho
function checkAnswer(indiceEscolhido, indiceCorreto, botaoClicado) {
    if (perguntaRespondida) return; // Evita duplo clique
    
    perguntaRespondida = true;
    const botoes = document.querySelectorAll('.option-btn');

    if (indiceEscolhido === indiceCorreto) {
        // Resposta Certa (Verde)
        botaoClicado.classList.add('correct');
        
        // Adiciona ponto para a equipe que é a dona do turno
        addManualScore(turnoAtual);
    } else {
        // Resposta Errada (Vermelho)
        botaoClicado.classList.add('wrong');
        
        // Mostra qual era a certa para referência visual
        botoes[indiceCorreto].classList.add('correct');
    }

    // Prepara para a próxima rodada
    setTimeout(() => {
        questionPanel.classList.add('hidden'); // Sobe a janela
        indicePerguntaAtual++;
        trocarTurno();
    }, 2500); // Espera 2.5 segundos para os jogadores verem o resultado
}

// Função para gerenciar a troca de times
function trocarTurno() {
    turnoAtual = turnoAtual === 'A' ? 'B' : 'A';
    atualizarVisualTurno();
}

function atualizarVisualTurno() {
    turnIndicator.innerText = `Turno: Equipe ${turnoAtual}`;
    if (turnoAtual === 'A') {
        teamA.classList.add('active');
        teamB.classList.remove('active');
    } else {
        teamB.classList.add('active');
        teamA.classList.remove('active');
    }
}
