// ============================
// site.js — Tiago Santos Palma
// ============================

// --- Ano no rodapé ---
document.querySelectorAll("[data-ano]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// --- Tema claro/escuro ---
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

// --- Frase rotativa na home ---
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

// --- Tempo de leitura automático ---
document.querySelectorAll("[data-artigo]").forEach((artigo) => {
  const span = artigo.querySelector(".tempo-leitura");
  if (!span) return;
  const palavras = artigo.textContent.trim().split(/\s+/).length;
  const min = Math.max(1, Math.round(palavras / 220));
  span.textContent = `${min} min de leitura`;
});

// --- Listas a partir de JSON ---
const _cacheJson = new Map();

async function buscarJson(path) {
  if (_cacheJson.has(path)) return _cacheJson.get(path);
  const res = await fetch(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  _cacheJson.set(path, data);
  return data;
}

function formatarData(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  if (isNaN(d)) return iso;
  const meses = [
    "jan",
    "fev",
    "mar",
    "abr",
    "mai",
    "jun",
    "jul",
    "ago",
    "set",
    "out",
    "nov",
    "dez",
  ];
  return `${meses[d.getMonth()]} ${d.getFullYear()}`;
}

function criarItemLista(post, base = "") {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = base + (post.url || "#");
  a.textContent = post.titulo || "(sem título)";
  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = formatarData(post.data);
  li.append(a, meta);
  return li;
}

async function renderizarLista(ul) {
  const jsonPaths = (ul.dataset.json || "").split(/\s+/).filter(Boolean);
  if (jsonPaths.length === 0) return;

  const filtro = ul.dataset.filtro;
  const limite = parseInt(ul.dataset.limite || "0", 10);

  try {
    const listas = await Promise.all(jsonPaths.map(buscarJson));
    let posts = listas.flat();

    if (filtro) {
      const [campo, valor] = filtro.split("=");
      posts = posts.filter((p) => p[campo] === valor);
    }

    posts.sort((a, b) => (b.data || "").localeCompare(a.data || ""));
    if (limite > 0) posts = posts.slice(0, limite);

    if (posts.length === 0) {
      const li = document.createElement("li");
      li.className = "meta";
      li.textContent = "Nenhum texto ainda.";
      ul.replaceChildren(li);
      return;
    }

    const base = ul.dataset.base || "";
    ul.replaceChildren(...posts.map((p) => criarItemLista(p, base)));
  } catch (e) {
    console.error("Erro ao carregar lista", jsonPaths, e);
    const li = document.createElement("li");
    li.className = "meta";
    li.textContent = "Não foi possível carregar os textos.";
    ul.replaceChildren(li);
  }
}

document.querySelectorAll("[data-lista]").forEach(renderizarLista);
