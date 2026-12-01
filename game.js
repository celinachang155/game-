// Lista das 10 novas rodadas com dificuldade progressiva
const bancoDePerguntas = [
  {
    categoria: "Multiplicação",
    pergunta: "Quanto é 8 × 9?",
    opcoes: ["72", "64", "81", "63"],
    correta: "72",
    explicacao: "8 × 10 é 80; tirando um 8, chegamos a 72."
  },
  {
    categoria: "Divisão",
    pergunta: "Quanto é 84 ÷ 7?",
    opcoes: ["12", "11", "14", "13"],
    correta: "12",
    explicacao: "Como 7 × 10 = 70 e 7 × 2 = 14, somando dá 12."
  },
  {
    categoria: "Multiplicação",
    pergunta: "Quanto é 15 × 6?",
    opcoes: ["90", "80", "96", "75"],
    correta: "90",
    explicacao: "15 × 2 = 30, e 30 × 3 = 90."
  },
  {
    categoria: "Divisão",
    pergunta: "Quanto é 135 ÷ 9?",
    opcoes: ["15", "14", "16", "13"],
    correta: "15",
    explicacao: "9 × 15 = 135 (90 + 45 = 135)."
  },
  {
    categoria: "Potenciação",
    pergunta: "Quanto é 6² (6 elevado a 2)?",
    opcoes: ["36", "12", "18", "64"],
    correta: "36",
    explicacao: "6² significa 6 × 6, que é igual a 36."
  },
  {
    categoria: "Potenciação",
    pergunta: "Quanto é 4³ (4 elevado a 3)?",
    opcoes: ["64", "12", "16", "48"],
    correta: "64",
    explicacao: "4³ = 4 × 4 × 4 = 16 × 4 = 64."
  },
  {
    categoria: "Raiz Quadrada",
    pergunta: "Qual é a raiz quadrada de 64 (√64)?",
    opcoes: ["8", "6", "7", "32"],
    correta: "8",
    explicacao: "√64 = 8 porque 8 × 8 = 64."
  },
  {
    categoria: "Potenciação",
    pergunta: "Quanto é 10³ (10 elevado a 3)?",
    opcoes: ["1000", "30", "100", "300"],
    correta: "1000",
    explicacao: "10³ = 10 × 10 × 10 = 1000 (basta colocar 3 zeros)."
  },
  {
    categoria: "Raiz Quadrada",
    pergunta: "Qual é a raiz quadrada de 169 (√169)?",
    opcoes: ["13", "12", "14", "16"],
    correta: "13",
    explicacao: "√169 = 13 porque 13 × 13 = 169."
  },
  {
    categoria: "Desafio Final: Raiz e Potência",
    pergunta: "Quanto é √100 + 3²?",
    opcoes: ["19", "16", "29", "18"],
    correta: "19",
    explicacao: "√100 = 10 e 3² = 9. Somando os dois: 10 + 9 = 19."
  }
];

// Variáveis de estado do jogo
let rodadaAtual = 0;
let pontos = 0;
let acertos = 0;
let vidas = 4;
let tempoInicio = 0;
const pontosPorAcerto = 100;
const pontuacaoMaxima = bancoDePerguntas.length * pontosPorAcerto;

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

const botaoComecar = document.getElementById("botao-comecar");
const botaoReiniciar = document.getElementById("botao-reiniciar");
const botaoTema = document.getElementById("botao-tema");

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

  const numeroExibido = Math.min(rodadaAtual + 1, bancoDePerguntas.length);
  indicadorRodada.textContent = `Rodada ${numeroExibido} de ${bancoDePerguntas.length}`;

  const porcentagem = (rodadaAtual / bancoDePerguntas.length) * 100;
  barraProgresso.style.width = `${porcentagem}%`;
  barraProgressoContainer.setAttribute("aria-valuenow", rodadaAtual);
}

// Inicia ou reinicia o jogo
function iniciarJogo() {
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
  const pontosFinais = document.getElementById("pontos-finais");
  const acertosFinais = document.getElementById("acertos-finais");

  if (venceu) {
    iconeFinal.textContent = "🏆";
    tituloFinal.textContent = "Mandou muito bem!";
    mensagemFinal.textContent = "Você venceu o desafio do Douringo e chegou até o fim!";
  } else {
    iconeFinal.textContent = "💜";
    tituloFinal.textContent = "Fim das vidas!";
    mensagemFinal.textContent = "Suas 4 vidas acabaram, mas você já treinou bastante. Tente de novo!";
  }

  pontosFinais.textContent = pontos;
  acertosFinais.textContent = `${acertos} / ${bancoDePerguntas.length}`;

  const tempoEmMs = Date.now() - tempoInicio;

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: pontuacaoMaxima,
      timeMs: tempoEmMs,
      detail: { jogo: "douringo" }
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
botaoReiniciar.addEventListener("click", iniciarJogo);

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