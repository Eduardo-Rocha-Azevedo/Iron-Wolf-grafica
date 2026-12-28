// header transparente ao rolar a página
const topo = document.querySelector("header");
const aoRolar = () => topo?.classList.toggle("rolou", window.scrollY > 20);
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

const WHATSAPP = "5541987074192";

// serviços em que a arte já está inclusa na personalização
const ARTE_INCLUSA = ["Etiqueta Escolar", "Xerox", "Apostilas"];

const textoArte = p => ARTE_INCLUSA.includes(p.item)
  ? ""
  : p.arte && "Arte: " + p.arte;

// Adesivos: preços para 50, 100, 150 e 200 unidades
const QTD_ADESIVO = [50, 100, 150, 200];
const ADESIVOS = {
  "Papel fotográfico adesivo": {
    "3 × 3 cm": [14.90, 24.90, 34.90, 44.90],
    "4 × 4 cm": [16.90, 29.90, 42.90, 54.90],
    "5 × 5 cm": [19.90, 34.90, 49.90, 64.90],
    "6 × 6 cm": [24.90, 44.90, 64.90, 84.90]
  },
  "Vinil adesivo (à prova d'água)": {
    "3 × 3 cm": [19.90, 29.90, 42.90, 54.90],
    "4 × 4 cm": [17.90, 32.90, 47.90, 62.90],
    "5 × 5 cm": [24.90, 39.90, 57.90, 74.90],
    "6 × 6 cm": [29.90, 49.90, 72.90, 94.90]
  }
};

// Apostilas: preço POR PÁGINA [a partir de, preto e branco, colorido]
const APOSTILAS = [
  [1, 1.50, 2.00],
  [2, 0.75, 2.00],
  [50, 0.50, 1.50],
  [100, 0.30, 1.00],
  [300, 0.25, 0.50],
  [1000, 0.20, 0.45],
  [5000, 0.15, 0.40]
];

// Etiqueta Escolar: opções com preço fechado
const KITS = {
  "Kit com nome: 50 etiquetas (33 pequenas, 9 médias e 8 grandes)": 25,
  "2 kits de etiquetas (ideal para irmãos)": 46,
  "Chaveiro com nome (1 unidade)": 8,
  "3 chaveiros com nome": 21,
  "Kit 50 etiquetas + 1 chaveiro": 29.90
};

// Outros itens: lote = quantidade que o preço cobre
const PRECOS = {
  "Cartões de Visita": { lote: 100, preco: { "Simples": 28, "Laminação Brilho": 38.90, "Laminação Holográfica": 44.90 } },
  "Comandas": { lote: 1, unidade: "blocos", preco: { "Bloco colado": 8, "Numerado": 10 } },
  "Apostilas": { lote: 1, unidade: "páginas" },
  "Etiquetas": { lote: 50, preco: 17.90 },
  "Etiqueta Escolar": { lote: 1, unidade: "kits ou conjuntos" },
  "Panfletos": { lote: 100, preco: { "Papel Monolúcido 90g": 24.90, "Papel Offset 75g": 19.90 } },
  "Receituário": { lote: 1, unidade: "blocos A5", preco: 20 },
  "Xerox": { lote: 1, unidade: "páginas", preco: { "Preto e branco": 0.50, "Colorido": 2 } }
};

const ACABAMENTOS = {
  "Adesivos": ["Brilho", "Fosco"],
  "Cartões de Visita": ["Simples", "Laminação Brilho", "Laminação Holográfica"],
  "Comandas": ["Bloco colado", "Numerado"],
  "Apostilas": ["Preto e branco", "Colorido"],
  "Etiquetas": ["Brilho", "Fosco"],
  "Etiqueta Escolar": ["Brilho"],
  "Panfletos": ["Papel Monolúcido 90g", "Papel Offset 75g"],
  "Receituário": ["Bloco colado"],
  "Xerox": ["Preto e branco", "Colorido"]
};

const FOTOS = {
  "Adesivos": "adesivo", "Cartões de Visita": "cartao", "Comandas": "comanda",
  "Apostilas": "apostila", "Etiquetas": "etiquetas", "Etiqueta Escolar": "etiqueta-escolar",
  "Panfletos": "panfletos", "Receituário": "receituario", "Xerox": "xerox"
};

// Panfletos monolúcido 90g, só frente: preços para 50, 100, 200 e 300 unidades
const QTD_PANFLETO = [50, 100, 200, 300];
const PANFLETOS = {
  "7 × 10 cm": [15, 29, 52, 75],
  "10 × 14 cm": [22.90, 32.90, 59.90, 85]
};
PRECOS["Panfletos"] = { lote: 50 };
ACABAMENTOS["Panfletos"] = ["Papel Monolúcido 90g (só frente)"];

const $ = id => document.getElementById(id);
const criar = (tag, props) => Object.assign(document.createElement(tag), props);
const reais = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// null = sob consulta
function valor(p) {
  const base = valorBase(p);
  // sem arte: + R$ 12,00 uma vez por item, se a arte não estiver inclusa
  const cobraArte = p.arte === "Não tenho" && !ARTE_INCLUSA.includes(p.item);
  return base === null ? null : base + (cobraArte ? 12 : 0);
}

function valorBase(p) {
  if (p.item === "Adesivos") {
    return ADESIVOS[p.material]?.[p.tamanho]?.[QTD_ADESIVO.indexOf(p.qtd)] ?? null;
  }
  if (p.item === "Apostilas") {
    const col = ["Preto e branco", "Colorido"].indexOf(p.acabamento) + 1;
    const faixa = APOSTILAS.findLast(f => p.qtd >= f[0]);
    if (!col || !faixa) return null;
    return Math.round(p.qtd * faixa[col] * 100) / 100;
  }
  if (p.item === "Etiqueta Escolar") { return KITS[p.material] ? KITS[p.material] * p.qtd : null; }

  if (p.item === "Panfletos") { return PANFLETOS[p.tamanho]?.[QTD_PANFLETO.indexOf(p.qtd)] ?? null; }

  const t = PRECOS[p.item];

  if (!t) return null;
  const v = typeof t.preco === "number" ? t.preco : t.preco[p.acabamento];
  return v === undefined ? null : (p.qtd / t.lote) * v;
}

const valido = p => p.item === "Adesivos"
  ? Boolean(p.material && p.tamanho && p.qtd >= 50)
  : p.item === "Apostilas"
  ? p.qtd >= 1 && ACABAMENTOS[p.item].includes(p.acabamento)
  : valor(p) !== null && p.qtd % PRECOS[p.item].lote === 0;

let pedido = [];
try {
  const salvo = JSON.parse(localStorage.getItem("pedido"));
  if (Array.isArray(salvo)) pedido = salvo.filter(valido);
} catch {}

const textoValor = p => valor(p) === null ? "sob consulta" : reais(valor(p));
const descrever = p =>
  `${p.qtd} ${p.item === "Apostilas" ? "páginas -" : "x"} ${p.item} (${[p.material, p.tamanho, p.acabamento, textoArte(p)].filter(Boolean).join(", ")}): ${textoValor(p)}`;

function textoTotal() {
  const soma = pedido.reduce((s, p) => s + (valor(p) ?? 0), 0);
  const consulta = pedido.some(p => valor(p) === null) ? " + itens sob consulta" : "";
  return `Total estimado: ${reais(soma)}${consulta}`;
}

function mostrar() {
  try { localStorage.setItem("pedido", JSON.stringify(pedido)); } catch {}
  if (!$("lista")) return;

  $("lista").replaceChildren(...pedido.map((p, i) => {
    const li = criar("li", { className: "item" });
    const foto = criar("img", { src: `img/${FOTOS[p.item]}.png`, alt: "" });

    const detalhes = [p.material, p.tamanho, p.acabamento, textoArte(p)].filter(Boolean).join(" • ");
    const texto = criar("div", {});
    texto.append(
      criar("b", { textContent: p.item }),
      criar("span", { textContent: `Quantidade: ${p.qtd}` }),
      criar("span", { textContent: detalhes }),
      criar("strong", { textContent: textoValor(p) })
    );

    const x = criar("button", { type: "button", textContent: "✕", title: "Remover" });
    x.setAttribute("aria-label", "Remover " + p.item);
    x.onclick = () => { pedido.splice(i, 1); mostrar(); };

    li.append(foto, texto, x);
    return li;
  }));

  $("lista").append(criar("li", {
    className: "total",
    textContent: pedido.length
      ? `${textoTotal()} (valor final confirmado pela gráfica)`
      : "Nenhum item ainda."
  }));
}

function campo(titulo, controle) {
  const label = criar("label", { textContent: titulo });
  label.append(controle);
  return label;
}

function lista(opcoes, convite) {
  const select = criar("select", { required: true });
  if (convite) select.append(criar("option", { value: "", textContent: convite }));
  select.append(...opcoes.map(o => criar("option", { textContent: o })));
  return select;
}

function alternar(controle, visivel) {
  controle.disabled = !visivel;
  controle.parentElement.style.display = visivel ? "" : "none";
}

// pedidos.html: botão "Ver opções" em cada produto
document.querySelectorAll("#servicos dl > div").forEach(card => {
  const nome = card.querySelector("dt").textContent.trim();
  const foto = card.querySelector("img");
  if (foto && FOTOS[nome]) foto.src = `img/${FOTOS[nome]}.png`;
  const dd = criar("dd", { className: "escolha" });
  dd.append(criar("a", { className: "btn", textContent: "Ver opções", href: "produto.html?item=" + encodeURIComponent(nome) }));
  card.append(dd);
});

// produto.html: nome e foto do item escolhido
if ($("produto")) {
  const nome = new URLSearchParams(location.search).get("item");
  const titulo = document.querySelector("#produto dt");
  const foto = document.querySelector("#produto img");
  if (FOTOS[nome]) {
    titulo.textContent = nome;
    foto.src = `img/${FOTOS[nome]}.png`;
    foto.alt = nome;
  } else {
    titulo.textContent = "Produto não encontrado";
    foto.remove();
  }
}

// produto.html: opções do item
document.querySelectorAll("#produto dl > div").forEach(card => {
  const item = card.querySelector("dt").textContent.trim();
  if (!ACABAMENTOS[item]) return;
  const dd = criar("dd", { className: "escolha" });
  const acab = lista(ACABAMENTOS[item]);
  const preco = criar("strong", {});
  let ler, extras = () => {};

  if (item === "Adesivos") {
    const material = lista(Object.keys(ADESIVOS), "Selecione o material");
    const tamanho = lista([...Object.keys(ADESIVOS["Papel fotográfico adesivo"]), "Outro tamanho"], "Selecione o tamanho");
    const medida = criar("input", { required: true, placeholder: "Ex.: 8 × 5 cm", maxLength: 30 });
    const qtd = lista([...QTD_ADESIVO, "Outra quantidade"]);
    const outra = criar("input", { type: "number", min: 50, value: 250, required: true });

    dd.append(campo("Material", material), campo("Tamanho", tamanho), campo("Qual tamanho?", medida),
      campo("Quantidade", qtd), campo("Quantas unidades? (mínimo 50)", outra));

    extras = () => {
      alternar(medida, tamanho.value === "Outro tamanho");
      alternar(outra, qtd.value === "Outra quantidade");
    };
    ler = () => ({
      item,
      material: material.value,
      tamanho: tamanho.value === "Outro tamanho" ? medida.value.trim() : tamanho.value,
      qtd: Number(qtd.value === "Outra quantidade" ? outra.value : qtd.value),
      acabamento: acab.value
    });
  } else {
    const { lote, unidade } = PRECOS[item];
    const qtd = criar("input", { type: "number", min: lote, step: lote, value: lote, required: true });
    const titulo = lote > 1 ? `Quantidade (de ${lote} em ${lote})` : `Quantidade (${unidade || "unidades"})`;
    dd.append(campo(titulo, qtd));
    ler = () => ({ item, qtd: Number(qtd.value), acabamento: acab.value });
    if (item === "Comandas") {
      const medida = lista(["10 × 14 cm", "9,5 × 14 cm", "9 × 21 cm"], "Selecione o tamanho");
      dd.prepend(campo("Tamanho", medida));
      ler = () => ({ item, tamanho: medida.value, qtd: Number(qtd.value), acabamento: acab.value });
    }
    if (item === "Panfletos") {
      const medida = lista(Object.keys(PANFLETOS), "Selecione o tamanho");
      const unidades = lista(QTD_PANFLETO);
      qtd.parentElement.remove();
      dd.prepend(campo("Tamanho", medida), campo("Quantidade", unidades));
      ler = () => ({ item, tamanho: medida.value, qtd: Number(unidades.value), acabamento: acab.value });
    }
    if (item === "Etiqueta Escolar") {
      const kit = lista(Object.keys(KITS), "Selecione a opção");
      const crianca = criar("input", { required: true, placeholder: "Ex.: Ana e Pedro", maxLength: 60 });
      dd.prepend(campo("Opção", kit), campo("Nome para personalizar", crianca));
      ler = () => ({
        item,
        material: kit.value,
        tamanho: "Nome: " + crianca.value.trim(),
        qtd: Number(qtd.value),
        acabamento: acab.value
      });
    }
  }

  const botao = criar("button", { type: "button", className: "btn", textContent: "Adicionar ao pedido" });
  dd.append(campo(item === "Apostilas" ? "Impressão" : "Acabamento", acab), preco, botao);
  if (ARTE_INCLUSA.includes(item)) {
    preco.before(criar("span", { textContent: "" }));
  } else {
    const arte = lista(["Tenho", "Não tenho"], "Selecione");
    const semArte = ler;
    ler = () => ({ ...semArte(), arte: arte.value });
    preco.before(campo("Arte (se não tiver: + R$ 12,00)", arte));
  }
  card.append(dd);

  const controles = () => [...dd.querySelectorAll("input, select")];

  const atualizar = () => {
    extras();
    const completo = controles().every(c => c.checkValidity());
    preco.textContent = completo ? `Valor: ${textoValor(ler())}` : "Preencha as opções para ver o preço";
  };
  dd.addEventListener("input", atualizar);

  botao.onclick = () => {
    if (!controles().every(c => c.reportValidity())) return;
    pedido.push(ler());
    mostrar();
    botao.textContent = "Adicionado. Adicionar outro";
  };

  atualizar();
});

$("f")?.addEventListener("submit", e => {
  e.preventDefault();
  if (!pedido.length) { $("aviso").textContent = "Adicione pelo menos um item."; return; }

  const linhas = pedido.map(p => "- " + descrever(p)).join("\n");
  const msg = `Olá! Sou ${$("nome").value}. Quero um orçamento:\n${linhas}\n${textoTotal()}\n${$("det").value}`;
  window.location.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
});

mostrar();