// ano no rodapé
document.querySelectorAll("[data-ano]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// tema: localStorage → preferência do sistema → claro
const raiz = document.documentElement;
const botao = document.getElementById("tema");
const salvo = localStorage.getItem("tema");

if (salvo === "noturno") {
  raiz.classList.add("noturno");
} else if (
  !salvo &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
) {
  raiz.classList.add("noturno");
}

function atualizarBotao() {
  if (!botao) return;
  const noturno = raiz.classList.contains("noturno");
  botao.textContent = noturno ? "☀" : "☾";
  botao.setAttribute(
    "aria-label",
    noturno ? "ativar tema claro" : "ativar tema escuro",
  );
  botao.setAttribute("aria-pressed", String(noturno));
}
atualizarBotao();

botao?.addEventListener("click", () => {
  raiz.classList.toggle("noturno");
  localStorage.setItem(
    "tema",
    raiz.classList.contains("noturno") ? "noturno" : "claro",
  );
  atualizarBotao();
});

// frase rotativa na home
const alvoFrase = document.getElementById("rodape-do-dia");
if (alvoFrase) {
  const frases = [
    "Se alguém estiver me observando: isto aqui é a prova.",
    "Escrito entre o trabalho, o estudo e a fuga do paradigma da produção.",
    "Leio menos do que gostaria. Escrevo mais do que devia.",
    "Erro do mês: ainda não corrigido. Paciência.",
    "Se discordar, ótimo. Escreva de volta.",
  ];
  alvoFrase.textContent = frases[Math.floor(Math.random() * frases.length)];
}

// tempo de leitura automático em artigos
document.querySelectorAll("[data-artigo]").forEach((artigo) => {
  const span = artigo.querySelector(".tempo-leitura");
  if (!span) return;
  const palavras = artigo.textContent.trim().split(/\s+/).length;
  const min = Math.max(1, Math.round(palavras / 220));
  span.textContent = `${min} min de leitura`;
});
