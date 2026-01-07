// Função com alerta
function mostrarAviso() {
  alert("Este artigo será atualizado em breve!");
}

// Função que aplica animação no card clicado
function animarCard(botao) {
  const card = botao.parentElement;
  card.classList.toggle("animado");
}

// Interação simples com manipulação visual
const botaoMensagem = document.getElementById("btnMensagem");
const mensagem = document.getElementById("mensagem");

function alternarMensagem() {
  mensagem.classList.toggle("visivel");
}

// Evento chamando a função
botaoMensagem.addEventListener("click",alternarMensagem);