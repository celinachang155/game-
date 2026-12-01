// Banco de perguntas separado nos 4 níveis: Fácil, Médio, Difícil e Super Difícil
const bancosPorNivel = {
  facil: {
    nome: "Fácil",
    questoes: [
      { categoria: "Multiplicação", pergunta: "Quanto é 4 × 6?", opcoes: ["24", "20", "28", "18"], correta: "24", explicacao: "4 grupos de 6 somam 24." },
      { categoria: "Divisão", pergunta: "Quanto é 36 ÷ 6?", opcoes: ["6", "5", "7", "8"], correta: "6", explicacao: "6 × 6 = 36, então 36 ÷ 6 = 6." },
      { categoria: "Multiplicação", pergunta: "Quanto é 7 × 5?", opcoes: ["35", "30", "40", "25"], correta: "35", explicacao: "7 × 5 = 35." },
      { categoria: "Divisão", pergunta: "Quanto é 45 ÷ 9?", opcoes: ["5", "4", "6", "7"], correta: "5", explicacao: "9 × 5 = 45." },
      { categoria: "Potenciação", pergunta: "Quanto é 3²?", opcoes: ["9", "6", "12", "8"], correta: "9", explicacao: "3² = 3 × 3 = 9." },
      { categoria: "Potenciação", pergunta: "Quanto é 4²?", opcoes: ["16", "8", "12", "20"], correta: "16", explicacao: "4² = 4 × 4 = 16." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √16?", opcoes: ["4", "8", "2", "6"], correta: "4", explicacao: "√16 = 4 porque 4 × 4 = 16." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √25?", opcoes: ["5", "10", "4", "6"], correta: "5", explicacao: "√25 = 5 porque 5 × 5 = 25." },
      { categoria: "Potenciação", pergunta: "Quanto é 2³?", opcoes: ["8", "6", "9", "4"], correta: "8", explicacao: "2³ = 2 × 2 × 2 = 8." },
      { categoria: "Desafio Fácil", pergunta: "Quanto é √9 + 2²?", opcoes: ["7", "5", "8", "6"], correta: "7", explicacao: "√9 = 3 e 2² = 4. Somando: 3 + 4 = 7." }
    ]
  },

  medio: {
    nome: "Médio",
    questoes: [
      { categoria: "Multiplicação", pergunta: "Quanto é 8 × 9?", opcoes: ["72", "64", "81", "63"], correta: "72", explicacao: "8 × 10 = 80; tirando 8, dá 72." },
      { categoria: "Divisão", pergunta: "Quanto é 84 ÷ 7?", opcoes: ["12", "11", "14", "13"], correta: "12", explicacao: "7 × 12 = 84." },
      { categoria: "Multiplicação", pergunta: "Quanto é 15 × 6?", opcoes: ["90", "80", "96", "75"], correta: "90", explicacao: "15 × 2 = 30 e 30 × 3 = 90." },
      { categoria: "Divisão", pergunta: "Quanto é 135 ÷ 9?", opcoes: ["15", "14", "16", "13"], correta: "15", explicacao: "9 × 15 = 135." },
      { categoria: "Potenciação", pergunta: "Quanto é 6²?", opcoes: ["36", "12", "18", "64"], correta: "36", explicacao: "6² = 6 × 6 = 36." },
      { categoria: "Potenciação", pergunta: "Quanto é 4³?", opcoes: ["64", "12", "16", "48"], correta: "64", explicacao: "4³ = 4 × 4 × 4 = 64." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √64?", opcoes: ["8", "6", "7", "32"], correta: "8", explicacao: "√64 = 8 porque 8 × 8 = 64." },
      { categoria: "Potenciação", pergunta: "Quanto é 10³?", opcoes: ["1000", "30", "100", "300"], correta: "1000", explicacao: "10³ = 10 × 10 × 10 = 1000." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √169?", opcoes: ["13", "12", "14", "16"], correta: "13", explicacao: "√169 = 13 porque 13 × 13 = 169." },
      { categoria: "Desafio Médio", pergunta: "Quanto é √100 + 3²?", opcoes: ["19", "16", "29", "18"], correta: "19", explicacao: "√100 = 10 e 3² = 9. Somando: 10 + 9 = 19." }
    ]
  },

  dificil: {
    nome: "Difícil",
    questoes: [
      { categoria: "Multiplicação", pergunta: "Quanto é 18 × 12?", opcoes: ["216", "196", "224", "208"], correta: "216", explicacao: "18 × 10 = 180 e 18 × 2 = 36; 180 + 36 = 216." },
      { categoria: "Divisão", pergunta: "Quanto é 225 ÷ 15?", opcoes: ["15", "14", "16", "13"], correta: "15", explicacao: "15² = 225, logo 225 ÷ 15 = 15." },
      { categoria: "Potenciação", pergunta: "Quanto é (-5)²?", opcoes: ["25", "-25", "10", "-10"], correta: "25", explicacao: "(-5) × (-5) = +25 (base negativa com expoente par dá positivo)." },
      { categoria: "Potenciação", pergunta: "Quanto é (-3)³?", opcoes: ["-27", "27", "-9", "9"], correta: "-27", explicacao: "(-3) × (-3) × (-3) = +9 × (-3) = -27." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √196?", opcoes: ["14", "13", "16", "18"], correta: "14", explicacao: "14 × 14 = 196." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √256?", opcoes: ["16", "14", "18", "15"], correta: "16", explicacao: "16 × 16 = 256." },
      { categoria: "Potenciação", pergunta: "Quanto é 2⁵ + 3²?", opcoes: ["41", "38", "19", "45"], correta: "41", explicacao: "2⁵ = 32 e 3² = 9. Somando: 32 + 9 = 41." },
      { categoria: "Divisão", pergunta: "Quanto é 312 ÷ 12?", opcoes: ["26", "24", "28", "22"], correta: "26", explicacao: "12 × 20 = 240; sobram 72, que dividido por 12 dá 6 (20 + 6 = 26)." },
      { categoria: "Raiz Quadrada", pergunta: "Quanto é √144 × √9?", opcoes: ["36", "15", "48", "27"], correta: "36", explicacao: "√144 = 12 e √9 = 3. Multiplicando: 12 × 3 = 36." },
      { categoria: "Desafio Difícil", pergunta: "Quanto é √225 - 2⁴?", opcoes: ["-1", "1", "7", "-7"], correta: "-1", explicacao: "√225 = 15 e 2⁴ = 16. Subtraindo: 15 - 16 = -1." }
    ]
  },

  super: {
    nome: "Super Difícil",
    questoes: [
      { categoria: "Potenciação", pergunta: "Quanto é 2³ × 2⁴?", opcoes: ["128", "64", "256", "32"], correta: "128", explicacao: "Na multiplicação de mesma base, somamos os expoentes: 2⁷ = 128." },
      { categoria: "Potenciação", pergunta: "Quanto é 5⁶ ÷ 5⁴?", opcoes: ["25", "5", "125", "10"], correta: "25", explicacao: "Na divisão de mesma base, subtraímos os expoentes: 5² = 25." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √400 + √625?", opcoes: ["45", "35", "55", "40"], correta: "45", explicacao: "√400 = 20 e √625 = 25. Somando: 20 + 25 = 45." },
      { categoria: "Potenciação", pergunta: "Quanto é (2³)²?", opcoes: ["64", "32", "12", "16"], correta: "64", explicacao: "Potência de potência multiplica os expoentes: 2⁶ = 64." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √900 ÷ √25?", opcoes: ["6", "5", "12", "30"], correta: "6", explicacao: "√900 = 30 e √25 = 5. Dividindo: 30 ÷ 5 = 6." },
      { categoria: "Potenciação", pergunta: "Quanto é 7⁰ + (-2)⁴?", opcoes: ["17", "23", "15", "-15"], correta: "17", explicacao: "Todo número (≠ 0) elevado a 0 é 1, e (-2)⁴ = 16. Logo: 1 + 16 = 17." },
      { categoria: "Multiplicação", pergunta: "Quanto é 24 × 15?", opcoes: ["360", "340", "380", "320"], correta: "360", explicacao: "24 × 10 = 240 e metade disso é 120; 240 + 120 = 360." },
      { categoria: "Raiz Quadrada", pergunta: "Qual é √(36 + 64)?", opcoes: ["10", "14", "48", "100"], correta: "10", explicacao: "Primeiro somamos dentro da raiz: 36 + 64 = 100. Depois √100 = 10." },
      { categoria: "Divisão", pergunta: "Quanto é (-192) ÷ 16?", opcoes: ["-12", "12", "-14", "-16"], correta: "-12", explicacao: "192 ÷ 16 = 12; como os sinais são diferentes, fica -12." },
      { categoria: "Desafio Mestre", pergunta: "Quanto é √324 + 3³ - 5²?", opcoes: ["20", "18", "22", "16"], correta: "20", explicacao: "√324 = 18, 3³ = 27 e 5² = 25. Conta: 18 + 27 - 25 = 20." }
    ]
  }
};

// Variáveis de estado do jogo
let nivelAtual = "facil";
let bancoDePerguntas = bancosPorNivel.facil.questoes;
let rodadaAtual = 0;
let pontos = 0;
let acertos = 0;
let vidas = 4;
let tempoInicio = 0;
const pontosPorAcerto = 100;

// Pegando os elementos da tela (HTML)
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const indicadorRodada = document.getElementById("indicador-rodada");
const valorVidas = document.getElementById("valor-vidas");
const valorPontos = document.getElementById("valor-pontos");
const barraProgresso = document.getElementById("barra-progresso");
const barraProgressoContainer = document.getElementById("barra-progresso-container");

const etiquetaCategoria = document.getElementById("etiqueta-categoria");
const textoPergunta = document.getElementById("texto-pergunta");
const gradeBaloes = document.getElementById("grade-baloes");

const caixaFeedback = document.getElementById("caixa-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const botaoProximo = document.getElementById("botao-proximo");

const botoesNivel = document.querySelectorAll(".botao-nivel");
const botaoComecar = document.getElementById("botao-comecar");
const botaoReiniciar = document.getElementById("botao-reiniciar");
const botaoTema = document.getElementById("botao-tema");

// Seleção dos botões de nível na tela inicial
botoesNivel.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesNivel.forEach((b) => b.classList.remove("selecionado"));
    botao.classList.add("selecionado");
    nivelAtual = botao.dataset.nivel;
  });
});

// Função para embaralhar as opções dos balões
function embaralharLista(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Atualiza os corações de vida, os pontos e a barra de progresso
function atualizarPainel() {
  const coracoesCheios = "❤️".repeat(Math.max(0, vidas));
  const coracoesVazios = "🤍".repeat(Math.max(0, 4 - vidas));
  valorVidas.textContent = coracoesCheios + coracoesVazios;
  valorPontos.textContent = pontos;

  const nomeNivel = bancosPorNivel[nivelAtual].nome;
  const numeroExibido = Math.min(rodadaAtual + 1, bancoDePerguntas.length);
  indicadorRodada.textContent = `${nomeNivel} • Rodada ${numeroExibido} de ${bancoDePerguntas.length}`;

  const porcentagem = (rodadaAtual / bancoDePerguntas.length) * 100;
  barraProgresso.style.width = `${porcentagem}%`;
  barraProgressoContainer.setAttribute("aria-valuenow", rodadaAtual);
}

// Inicia o jogo no nível escolhido
function iniciarJogo() {
  bancoDePerguntas = bancosPorNivel[nivelAtual].questoes;
  rodadaAtual = 0;
  pontos = 0;
  acertos = 0;
  vidas = 4;
  tempoInicio = Date.now();

  telaInicio.classList.add("oculto");
  telaFim.classList.add("oculto");
  telaJogo.classList.remove("oculto");

  atualizarPainel();
  carregarRodada();
  notificarAlturaPortal();
}

// Volta para a tela de escolher nível
function voltarParaEscolhaNivel() {
  telaFim.classList.add("oculto");
  telaJogo.classList.add("oculto");
  telaInicio.classList.remove("oculto");
  indicadorRodada.textContent = "Escolha um nível";
  barraProgresso.style.width = "0%";
  notificarAlturaPortal();
}

// Mostra a pergunta atual e cria os 4 balões na tela
function carregarRodada() {
  const questao = bancoDePerguntas[rodadaAtual];

  etiquetaCategoria.textContent = questao.categoria;
  textoPergunta.textContent = questao.pergunta;
  caixaFeedback.classList.add("oculto");
  caixaFeedback.classList.remove("acerto", "erro");
  gradeBaloes.innerHTML = "";

  const opcoesEmbaralhadas = embaralharLista(questao.opcoes);

  opcoesEmbaralhadas.forEach((opcao, indice) => {
    const botaoBalao = document.createElement("button");
    botaoBalao.type = "button";
    botaoBalao.className = `balao balao-${indice}`;
    botaoBalao.textContent = opcao;
    botaoBalao.setAttribute("aria-label", `Opção de resposta ${opcao}`);

    botaoBalao.addEventListener("click", () => {
      verificarResposta(opcao, botaoBalao);
    });

    gradeBaloes.appendChild(botaoBalao);
  });

  notificarAlturaPortal();
}

// Verifica se o balão clicado está certo ou errado
function verificarResposta(respostaEscolhida, balaoClicado) {
  const questao = bancoDePerguntas[rodadaAtual];
  const todosBaloes = gradeBaloes.querySelectorAll(".balao");

  todosBaloes.forEach((balao) => {
    balao.disabled = true;
    if (balao.textContent === questao.correta) {
      balao.classList.add("correto");
    }
  });

  if (respostaEscolhida === questao.correta) {
    pontos += pontosPorAcerto;
    acertos += 1;
    caixaFeedback.classList.add("acerto");
    textoFeedback.textContent = `Acertou! +${pontosPorAcerto} pontos. ${questao.explicacao}`;
  } else {
    vidas -= 1;
    balaoClicado.classList.add("errado");
    caixaFeedback.classList.add("erro");
    textoFeedback.textContent = `Ops! A resposta certa era ${questao.correta}. ${questao.explicacao}`;
  }

  atualizarPainel();

  if (vidas <= 0) {
    botaoProximo.textContent = "Ver Resultado";
  } else if (rodadaAtual + 1 >= bancoDePerguntas.length) {
    botaoProximo.textContent = "Finalizar Jogo";
  } else {
    botaoProximo.textContent = "Próxima Rodada";
  }

  caixaFeedback.classList.remove("oculto");
  notificarAlturaPortal();
}

// Avança para a próxima pergunta ou encerra o jogo
function avancarRodada() {
  if (vidas <= 0) {
    finalizarJogo(false);
    return;
  }

  rodadaAtual += 1;

  if (rodadaAtual >= bancoDePerguntas.length) {
    barraProgresso.style.width = "100%";
    finalizarJogo(true);
  } else {
    atualizarPainel();
    carregarRodada();
  }
}

// Mostra a tela final e envia o resultado para o portal da escola
function finalizarJogo(venceu) {
  telaJogo.classList.add("oculto");
  telaFim.classList.remove("oculto");

  const iconeFinal = document.getElementById("icone-final");
  const tituloFinal = document.getElementById("titulo-final");
  const mensagemFinal = document.getElementById("mensagem-final");
  const nivelFinal = document.getElementById("nivel-final");
  const pontosFinais = document.getElementById("pontos-finais");
  const acertosFinais = document.getElementById("acertos-finais");

  const nomeNivel = bancosPorNivel[nivelAtual].nome;

  if (venceu) {
    iconeFinal.textContent = "🏆";
    tituloFinal.textContent = "Mandou muito bem!";
    mensagemFinal.textContent = `Você venceu o nível ${nomeNivel} do Douringo!`;
  } else {
    iconeFinal.textContent = "💜";
    tituloFinal.textContent = "Fim das vidas!";
    mensagemFinal.textContent = `Suas 4 vidas acabaram no nível ${nomeNivel}. Tente de novo!`;
  }

  nivelFinal.textContent = nomeNivel;
  pontosFinais.textContent = pontos;
  acertosFinais.textContent = `${acertos} / ${bancoDePerguntas.length}`;

  const tempoEmMs = Date.now() - tempoInicio;
  const pontuacaoMaxima = bancoDePerguntas.length * pontosPorAcerto;

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: pontuacaoMaxima,
      timeMs: tempoEmMs,
      detail: { jogo: "douringo", nivel: nivelAtual }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Alterna entre tema claro e escuro
function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    botaoTema.textContent = "☀️";
  } else {
    document.documentElement.removeAttribute("data-theme");
    botaoTema.textContent = "🌙";
  }
}

botaoTema.addEventListener("click", () => {
  const estaEscuro = document.documentElement.getAttribute("data-theme") === "dark";
  aplicarTema(estaEscuro ? "light" : "dark");
});

botaoComecar.addEventListener("click", iniciarJogo);
botaoProximo.addEventListener("click", avancarRodada);
botaoReiniciar.addEventListener("click", voltarParaEscolhaNivel);

// --- INTEGRAÇÃO COM O PORTAL DA ESCOLA ---

function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    aplicarTema(dados.theme === "dark" ? "dark" : "light");
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else if (!dados.fullscreen && document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

window.addEventListener("DOMContentLoaded", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});