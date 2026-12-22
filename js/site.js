// 1) ano automático no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// 2) tema claro/escuro salvo em localStorage
const raiz = document.documentElement;
const botao = document.getElementById("tema");
const salvo = localStorage.getItem("tema");
if (salvo === "noturno") raiz.classList.add("noturno");
botao?.addEventListener("click", () => {
  raiz.classList.toggle("noturno");
  localStorage.setItem(
    "tema",
    raiz.classList.contains("noturno") ? "noturno" : "claro",
  );
});

// 3) rodapé rotativo (piada/frase) — puro array local
const frases = [
  "Erro do mês ainda não corrigido. Paciência.",
  "Escrito em 3 cafés e 1 crise existencial.",
  "Se discordar, ótimo. Escreva de volta.",
  "Nenhum teorema foi ferido nesta produção.",
];
const alvo = document.getElementById("rodape-do-dia");
if (alvo) alvo.textContent = frases[Math.floor(Math.random() * frases.length)];

// 4) tempo de leitura automático em artigos
const artigo = document.querySelector("[data-artigo]");
if (artigo) {
  const palavras = artigo.textContent.trim().split(/\s+/).length;
  const min = Math.max(1, Math.round(palavras / 220));
  const span = document.querySelector(".tempo-leitura");
  if (span) span.textContent = `${min} min de leitura`;
}
