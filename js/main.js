// Monta a página a partir de js/dados.js e roda os efeitos (varal, fagulhas, marcação).
// Para mudar conteúdo, edite js/dados.js — não precisa mexer aqui.
import { LINKS, SITE, TEMA, NUMEROS, HISTORIA, AGENDA, SORTEIOS, GALERIA, ENCERRAMENTO } from "./dados.js";
import { separarAgenda, formatarData, sorteiosAtivos, linkValido, textoFalta, formatarHora, preenchido, eventoValido, destaqueTopo } from "./agenda.js";

const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dpr = Math.min(devicePixelRatio || 1, 2);
const raiz = document.documentElement;
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...filhos) => { const e = Object.assign(document.createElement(tag), props); e.append(...filhos); return e; };
const hoje = new Date();
const faltando = [];

/* ================= TEMA DA TEMPORADA ================= */
let CORES = TEMA.bandeiras;
Object.entries(TEMA.cores).forEach(([k, v]) => raiz.style.setProperty("--" + k, v));
raiz.dataset.ornamento = TEMA.ornamento || "";
if (TEMA.fonte?.google) {
  document.head.append(el("link", { rel: "stylesheet", href: `https://fonts.googleapis.com/css2?family=${TEMA.fonte.google}&display=swap` }));
  raiz.style.setProperty("--fonte-tema", `"${TEMA.fonte.nome}", var(--fonte)`);
}
$("selo-img").src = $("tema-cartaz").src = TEMA.cartaz;
$("tema-cartaz").alt = TEMA.cartazAlt;
$("selo-ano").textContent = $("tema-ano").textContent = TEMA.ano;
$("selo-nome").textContent = TEMA.nome;
$("nav-tema").textContent = "Tema " + TEMA.ano;
$("tema-nome").append(TEMA.nome, ...(TEMA.complemento ? [el("small", { textContent: TEMA.complemento })] : []));
$("tema-chamada").textContent = TEMA.chamada;
$("tema-texto").append(...TEMA.texto.map(p => el("p", { textContent: p })));
$("tema-itens").append(...TEMA.itens.map(([dt, dd]) => el("div", {}, el("dt", { textContent: dt }), el("dd", { textContent: dd }))));
$("tema-itens").hidden = !TEMA.itens.length;
document.querySelector('meta[name="theme-color"]').content = TEMA.cores.c1;

/* ================= TOPO ================= */
$("titulo").innerHTML = SITE.titulo.split(" ").map((w, i) => `<span class="p" style="--i:${i}">${w.replace(/</g, "&lt;")}</span>`).join(" ");
$("intro").textContent = SITE.intro;

/* ================= HISTÓRIA ================= */
const nums = NUMEROS.filter(n => preenchido(n.valor) ? true : (faltando.push("NUMEROS: " + n.rotulo), false));
$("numeros").append(...nums.map(n => el("li", {}, el("b", { textContent: n.valor }), el("span", { textContent: n.rotulo }))));
const marcos = HISTORIA.filter(h => preenchido(h.ano) && preenchido(h.titulo) ? true : (faltando.push("HISTORIA: " + h.titulo), false));
$("linha").append(...marcos.map(h => el("li", {},
  el("span", { className: "ano", textContent: h.ano }), el("h3", { textContent: h.titulo }),
  ...(preenchido(h.texto) ? [el("p", { textContent: h.texto })] : []),
  ...(preenchido(h.premio) ? [premio(h.premio)] : []))));
function premio(txt) { // selo com troféu
  const p = el("p", { className: "premio" });
  p.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm0 4H6v1a2 2 0 0 0 1 1.7V7Zm10 0v2.7A2 2 0 0 0 18 8V7h-1Z"/></svg>';
  p.append(el("span", { className: "sr", textContent: "Prêmio: " }), txt);
  return p;
}

/* ================= AGENDA ================= */
AGENDA.filter(e => !eventoValido(e)).forEach(e => faltando.push(`AGENDA: "${e.titulo}" tem data ou hora fora do formato (use "AAAA-MM-DD" e "20:30") e não aparece`));
SORTEIOS.filter(s => !eventoValido({ data: s.encerra })).forEach(s => faltando.push(`SORTEIOS: "${s.titulo}" tem 'encerra' fora do formato "AAAA-MM-DD" e não aparece`));
const { proximos, passados } = separarAgenda(AGENDA, hoje);
const trilha = $("trilha");
const SEMANA_LONGA = { dom: "domingo", seg: "segunda", ter: "terça", qua: "quarta", qui: "quinta", sex: "sexta", "sáb": "sábado" };
// passados primeiro (mais antigo à esquerda), depois os próximos; a trilha abre no próximo evento
[...passados.slice().reverse(), ...proximos].forEach(ev => {
  const f = formatarData(ev.data), passou = passados.includes(ev);
  const onde = el("p", { className: "onde", textContent: [ev.local, ev.cidade].filter(preenchido).join(", ") });
  if (linkValido(ev.mapa)) onde.append(" ", el("a", { href: ev.mapa, target: "_blank", rel: "noopener", textContent: "Ver no mapa" }));
  trilha.append(el("li", { className: "ingresso" + (passou ? " passou" : "") },
    ...(ev.hora ? [el("span", { className: "hora", textContent: formatarHora(ev.hora) })] : []),
    el("div", { className: "dia", textContent: f.dia }),
    el("div", { className: "mes", textContent: `${f.mes}, ${SEMANA_LONGA[f.semana]}` }),
    el("h3", { textContent: ev.titulo }), onde,
    el("span", { className: "falta", textContent: textoFalta(ev, hoje) }),
    ...(ev.exemplo ? [el("span", { className: "exemplo", textContent: "exemplo" })] : [])));
});
// sem evento futuro = temporada encerrada: ingresso carimbado no lugar da agenda
const encerrada = proximos.length === 0;
$("encerrada").hidden = !encerrada;
if (encerrada) {
  const ano = TEMA.ano, marco = HISTORIA.find(h => String(h.ano) === String(ano));
  $("enc-ano").textContent = ano;
  $("enc-titulo").textContent = `A temporada ${ano} chegou ao fim`;
  $("enc-tema").textContent = [TEMA.nome, TEMA.complemento].filter(Boolean).join(" ");
  if (marco && preenchido(marco.premio)) { const p = premio(marco.premio); p.className = "enc-premio"; $("enc-premio").replaceWith(p); }
  $("enc-texto").textContent = (ENCERRAMENTO?.texto || "") + ` A agenda de ${ano + 1} sai primeiro no Instagram.`;
  $("agenda-sub").textContent = `Obrigado pela temporada ${ano}. As datas de ${ano + 1} aparecem aqui assim que forem fechadas.`;
}
trilha.hidden = proximos.length + passados.length === 0;
requestAnimationFrame(() => {
  const prox = trilha.querySelector(".ingresso:not(.passou)");
  if (prox) trilha.scrollLeft = prox.offsetLeft - trilha.firstElementChild.offsetLeft;
});
arrastaComMouse(trilha);

// contagem regressiva (ou "É hoje!") no topo
const txt = $("contagem-txt"), relogio = $("relogio");
const tic = () => {
  const dest = destaqueTopo(AGENDA, new Date());
  if (!dest) { txt.textContent = `Temporada ${TEMA.ano} encerrada. Agenda ${TEMA.ano + 1} em breve`; return; }
  if (dest.tipo === "hoje") {
    txt.textContent = `É hoje! ${dest.evento.titulo}` + (dest.evento.hora ? `, ${formatarHora(dest.evento.hora)}` : "");
    return;
  }
  let s = Math.max(0, (dest.momento - Date.now()) / 1000 | 0);
  const d = s / 86400 | 0; s %= 86400; const h = s / 3600 | 0; s %= 3600; const m = s / 60 | 0; s %= 60;
  if (!txt.contains(relogio)) txt.replaceChildren("Próxima apresentação em ", relogio);
  relogio.textContent = `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
};
tic(); setInterval(tic, 1000);

/* ================= GALERIA ================= */
const fotos = $("fotos");
fotos.append(...GALERIA.map((f, i) => {
  const b = el("button"); b.dataset.i = i; b.setAttribute("aria-label", "Ampliar foto: " + f.alt);
  return el("li", { className: "polaroide" }, el("img", { src: f.src, alt: f.alt, loading: "lazy", decoding: "async" }), b);
}));
fotos.querySelectorAll(".polaroide").forEach((p, i) => p.style.setProperty("--r", [-3, 2.5, -1.5, 3, -2.5, 1.5][i % 6] + "deg"));
const moveuFotos = arrastaComMouse(fotos);
let ultS = fotos.scrollLeft, vel = 0;
fotos.addEventListener("scroll", () => { vel += (fotos.scrollLeft - ultS) * .15; ultS = fotos.scrollLeft; }, { passive: true });
(function balancaFotos() {
  vel *= .9;
  fotos.style.setProperty("--balanco", Math.max(-14, Math.min(14, -vel)).toFixed(2) + "deg");
  requestAnimationFrame(balancaFotos);
})();
const tela = $("tela"), telaImg = $("tela-img"); let atual = 0;
const mostra = i => {
  atual = (i + GALERIA.length) % GALERIA.length;
  telaImg.src = GALERIA[atual].src; telaImg.alt = GALERIA[atual].alt;
  telaImg.style.animation = "none"; void telaImg.offsetWidth; telaImg.style.animation = "";
};
fotos.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (!b || moveuFotos() > 6) return; mostra(+b.dataset.i); tela.showModal(); });
$("ant").onclick = () => mostra(atual - 1);
$("prox").onclick = () => mostra(atual + 1);
$("fechar").onclick = () => tela.close();
tela.addEventListener("click", e => { if (e.target === tela) tela.close(); });
tela.addEventListener("keydown", e => { if (e.key === "ArrowLeft") mostra(atual - 1); if (e.key === "ArrowRight") mostra(atual + 1); });

/* ================= FAÇA PARTE, SORTEIOS, RODAPÉ ================= */
const insc = linkValido(LINKS.inscricao);
$("btn-inscricao").hidden = !insc; $("inscricao-breve").hidden = insc;
if (insc) $("btn-inscricao").href = LINKS.inscricao; else faltando.push("LINKS.inscricao");

const ativos = sorteiosAtivos(SORTEIOS, hoje);
$("lista-sorteios").append(...ativos.map(s => {
  const { dia, mes } = formatarData(s.encerra);
  return el("li", { className: "sorteio" },
    el("h3", { textContent: s.titulo }), el("p", { className: "premio", textContent: s.premio }),
    ...(preenchido(s.regras) ? [el("p", { textContent: s.regras })] : []),
    el("p", { textContent: `Participe até ${dia} de ${mes}.` }),
    ...(linkValido(s.link) ? [el("a", { className: "btn btn-fogo", href: s.link, target: "_blank", rel: "noopener", textContent: "Participar do sorteio" })] : []));
}));
$("lista-sorteios").hidden = !ativos.length; $("sorteios-vazio").hidden = !!ativos.length;

if (linkValido(LINKS.instagram)) document.querySelectorAll('a[href^="https://www.instagram.com"]').forEach(a => { a.href = LINKS.instagram; });
if (linkValido(LINKS.whatsapp)) {
  $("link-whatsapp").href = $("btn-whatsapp").href = LINKS.whatsapp;
  $("btn-whatsapp").hidden = false;
} else { $("link-whatsapp").parentElement.hidden = true; faltando.push("LINKS.whatsapp"); }
// contratar: link próprio com mensagem de orçamento; sem ele, usa o WhatsApp comum; sem nenhum, fica o Instagram
const linkContratar = [LINKS.contratar, LINKS.whatsapp].find(linkValido);
if (linkContratar) $("btn-contratar").href = linkContratar;
else $("btn-contratar").textContent = "Pedir orçamento pelo Instagram";
$("ano").textContent = hoje.getFullYear();
if (faltando.length) console.info("Quadrilha B13 — a preencher ou corrigir em js/dados.js:\n- " + faltando.join("\n- "));

/* ================= MENU (celular) ================= */
const nav = $("nav"), menu = $("menu");
menu.addEventListener("click", () => { const a = nav.classList.toggle("aberta"); menu.setAttribute("aria-expanded", a); });
$("menu-links").addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("aberta"); menu.setAttribute("aria-expanded", "false"); } });

/* ================= ARRASTAR COM O MOUSE ================= */
function arrastaComMouse(caixa) {
  let arr = null, moveu = 0;
  caixa.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; arr = { x: e.clientX, s: caixa.scrollLeft }; moveu = 0; caixa.classList.add("arrastando"); });
  addEventListener("pointermove", e => { if (!arr) return; moveu = Math.max(moveu, Math.abs(e.clientX - arr.x)); caixa.scrollLeft = arr.s - (e.clientX - arr.x); });
  addEventListener("pointerup", () => { if (arr) { arr = null; caixa.classList.remove("arrastando"); } });
  return () => moveu;
}

/* ================= CÉU ACOMPANHA A ROLAGEM ================= */
const ceu = () => {
  const max = raiz.scrollHeight - innerHeight;
  raiz.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / (max * 0.8)).toFixed(3) : 0);
};
addEventListener("scroll", ceu, { passive: true }); ceu();

/* ================= CANVAS ================= */
function ajusta(cv) {
  const r = cv.getBoundingClientRect();
  cv.width = r.width * dpr; cv.height = r.height * dpr;
  const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: r.width, h: r.height };
}

/* ---------- varal com física (verlet) ---------- */
const cvV = $("varal");
let V, cordas = [], arrastado = null, ptr = null, rajada = 0;
function montaVaral() {
  V = ajusta(cvV);
  const n = V.w < 600 ? 14 : 26;
  // folga para a barriga da corda caber no canvas: f ≈ 1 + 8/3·(flecha/vão)²
  const vao = V.w + 40, folga = flecha => 1 + (8 / 3) * (flecha / vao) ** 2;
  const flecha = Math.min(100, vao * .17);
  cordas = [
    { y0: 26, n: n - 4, folga: folga(flecha * .75), alfa: .55, esc: .8 },
    { y0: 6, n, folga: folga(flecha), alfa: 1, esc: 1 },
  ].map(c => {
    const pts = [];
    for (let i = 0; i < c.n; i++) { const x = -20 + vao * i / (c.n - 1); pts.push({ x, y: c.y0, px: x, py: c.y0, fixo: i === 0 || i === c.n - 1 }); }
    return { ...c, pts, rest: vao / (c.n - 1) * c.folga };
  });
  for (let k = 0; k < 120; k++) cordas.forEach(c => passo(c, 0));
}
function passo(c, t) {
  const P = c.pts;
  P.forEach((p, i) => {
    if (p.fixo || p === arrastado) return;
    const vx = (p.x - p.px) * .985, vy = (p.y - p.py) * .985;
    p.px = p.x; p.py = p.y;
    p.x += vx; p.y += vy + .42 - rajada * .9 * (.5 + .5 * Math.sin(t * 6 + i * .8));
  });
  for (let k = 0; k < 8; k++) for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const f = (d - c.rest) / d, la = a.fixo || a === arrastado, lb = b.fixo || b === arrastado;
    const ka = la ? 0 : lb ? 1 : .5, kb = lb ? 0 : la ? 1 : .5;
    a.x += dx * f * ka; a.y += dy * f * ka; b.x -= dx * f * kb; b.y -= dy * f * kb;
  }
}
function desenhaVaral(t) {
  const { ctx, w, h } = V; ctx.clearRect(0, 0, w, h);
  cordas.forEach((c, ci) => {
    const P = c.pts;
    ctx.globalAlpha = c.alfa;
    ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y);
    for (let i = 1; i < P.length - 1; i++) ctx.quadraticCurveTo(P[i].x, P[i].y, (P[i].x + P[i + 1].x) / 2, (P[i].y + P[i + 1].y) / 2);
    ctx.lineTo(P[P.length - 1].x, P[P.length - 1].y);
    ctx.strokeStyle = "rgba(255,240,215,.75)"; ctx.lineWidth = 1.4; ctx.stroke();
    for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i], ang = Math.atan2(b.y - a.y, b.x - a.x);
      const fw = c.rest * .74 * c.esc, fh = fw * 1.2;
      const tremor = Math.sin(t * 3 + i * .9 + ci) * (.05 + rajada * .35);
      ctx.save(); ctx.translate((a.x + b.x) / 2, (a.y + b.y) / 2); ctx.rotate(ang + tremor);
      ctx.beginPath(); ctx.moveTo(-fw / 2, 0); ctx.lineTo(fw / 2, 0); ctx.lineTo(fw / 2, fh); ctx.lineTo(0, fh * .72); ctx.lineTo(-fw / 2, fh); ctx.closePath();
      ctx.fillStyle = CORES[(i + ci * 2) % CORES.length]; ctx.fill();
      const g = ctx.createLinearGradient(-fw / 2, 0, fw / 2, fh); g.addColorStop(0, "rgba(255,255,255,.28)"); g.addColorStop(.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(0,0,0,.18)");
      ctx.fillStyle = g; ctx.fill(); ctx.restore();
    }
  });
  ctx.globalAlpha = 1;
}
const posV = e => { const r = cvV.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
cvV.addEventListener("pointerdown", e => {
  const q = posV(e); let melhor = null, dist = 60;
  cordas.slice().reverse().forEach(c => c.pts.forEach(p => { const d = Math.hypot(p.x - q.x, p.y - q.y); if (!p.fixo && d < dist) { dist = d; melhor = p; } }));
  if (melhor) { arrastado = melhor; cvV.setPointerCapture(e.pointerId); cvV.classList.add("puxando"); document.querySelector(".dica").style.display = "none"; }
});
cvV.addEventListener("pointermove", e => {
  const q = posV(e);
  if (arrastado) { arrastado.px = arrastado.x; arrastado.py = arrastado.y; arrastado.x = q.x; arrastado.y = Math.max(-10, Math.min(V.h - 10, q.y)); }
  else if (ptr) {
    const dx = q.x - ptr.x, dy = q.y - ptr.y;
    cordas.forEach(c => c.pts.forEach(p => { if (!p.fixo && Math.hypot(p.x - q.x, p.y - q.y) < 45) { p.x += dx * .25; p.y += dy * .25; } }));
  }
  ptr = q;
});
const solta = () => { arrastado = null; cvV.classList.remove("puxando"); };
cvV.addEventListener("pointerup", solta); cvV.addEventListener("pointercancel", solta);
cvV.addEventListener("pointerleave", () => { ptr = null; });

/* ---------- fagulhas da fogueira ---------- */
const cvF = $("fagulhas"); let F, faiscas = [];
function nasce(x, y, forca = 1) {
  faiscas.push({ x, y, vx: (Math.random() - .5) * .6 * forca, vy: -(.6 + Math.random() * 1.6) * forca, vida: 1, gasto: .004 + Math.random() * .008, r: .8 + Math.random() * 2, s: Math.random() * 9 });
}
function fagulhas(t) {
  const { ctx, w, h } = F; ctx.clearRect(0, 0, w, h);
  if (faiscas.length < 110 && Math.random() < .6) nasce(w * (.25 + Math.random() * .75), h + 4);
  ctx.globalCompositeOperation = "lighter";
  faiscas = faiscas.filter(p => p.vida > 0);
  for (const p of faiscas) {
    p.vx += Math.sin(t * 2 + p.s) * .015; p.x += p.vx; p.y += p.vy; p.vida -= p.gasto;
    const a = Math.max(0, p.vida);
    ctx.fillStyle = `rgba(255,${120 + 100 * a | 0},50,${a * .15})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 7); ctx.fill();
    ctx.fillStyle = `rgba(255,${190 + 60 * a | 0},120,${a * .9})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
  }
  ctx.globalCompositeOperation = "source-over";
}
const hero = $("topo");
hero.addEventListener("pointerdown", e => {
  if (e.target.closest("a,button,#varal")) return;
  const r = cvF.getBoundingClientRect();
  for (let i = 0; i < 40; i++) nasce(e.clientX - r.left, e.clientY - r.top, 1.8);
});

/* ---------- logo inclina com o mouse ---------- */
const logo = $("logo");
hero.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  logo.style.setProperty("--ry", (x * 18).toFixed(1) + "deg"); logo.style.setProperty("--rx", (-y * 14).toFixed(1) + "deg");
});

/* ---------- marcação ---------- */
const cvX = $("fx"); let X, chuva = false, fimChuva = 0, gotas = [], confete = [], cobra = null;
function desenhaCobra(ctx, w, t) {
  const c = cobra; c.x += c.v; if (c.fuga) c.alfa -= .04;
  if (c.x - 600 > w || c.alfa <= 0) { cobra = null; return; }
  ctx.save(); ctx.globalAlpha = Math.max(0, c.alfa);
  const seg = 34, passoX = 15, y = c.y;
  for (let i = seg; i >= 0; i--) {
    const px = c.x - i * passoX, py = y + Math.sin(px * .028 - t * 7) * 22;
    ctx.fillStyle = i % 4 < 2 ? "#2f9a2c" : "#f6c21c";
    ctx.beginPath(); ctx.arc(px, py, 13 * (1 - i / seg * .75), 0, 7); ctx.fill();
  }
  const hy = y + Math.sin(c.x * .028 - t * 7) * 22;
  ctx.fillStyle = "#2f9a2c"; ctx.beginPath(); ctx.ellipse(c.x + 8, hy, 18, 13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(c.x + 14, hy - 6, 4, 0, 7); ctx.fill();
  ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(c.x + 15, hy - 6, 2, 0, 7); ctx.fill();
  if (Math.sin(t * 12) > 0) { ctx.strokeStyle = "#e1261c"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(c.x + 25, hy + 2); ctx.lineTo(c.x + 37, hy + 2); ctx.lineTo(c.x + 42, hy - 2); ctx.moveTo(c.x + 37, hy + 2); ctx.lineTo(c.x + 42, hy + 6); ctx.stroke(); }
  ctx.restore();
}
function efeitos(t = 0) {
  const { ctx, w, h } = X; ctx.clearRect(0, 0, w, h);
  if (chuva && performance.now() > fimChuva) chuva = false;
  if (cobra) desenhaCobra(ctx, w, t);
  if (chuva && gotas.length < 260) for (let i = 0; i < 6; i++) gotas.push({ x: Math.random() * (w + 200) - 100, y: -20, v: 9 + Math.random() * 7, l: 12 + Math.random() * 14 });
  ctx.strokeStyle = "rgba(190,215,255,.6)"; ctx.lineWidth = 1.3;
  gotas = gotas.filter(g => g.y < h + 30);
  for (const g of gotas) { g.y += g.v; g.x -= g.v * .18; ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x + g.l * .18, g.y - g.l); ctx.stroke(); }
  confete = confete.filter(c => c.y < h + 40 && c.x < w + 60);
  for (const c of confete) {
    c.vy += c.g ?? .12; c.vx *= c.atrito ?? .99; c.x += c.vx; c.y += c.vy; c.a += c.va;
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a); ctx.scale(1, Math.cos(c.a * 1.7));
    ctx.fillStyle = c.cor; ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.lineTo(7, 14); ctx.lineTo(0, 10); ctx.lineTo(-7, 14); ctx.fill(); ctx.restore();
  }
}
const grito = $("grito"), anuncio = $("anuncio");
function grita(txt) {
  grito.firstElementChild.textContent = txt; anuncio.textContent = txt;
  grito.classList.remove("ativo"); void grito.offsetWidth; grito.classList.add("ativo");
}
let tBal1, tBal2;
const FALAS = {
  anarrie() {
    grita("Anarriê!"); rajada = 1;
    for (let i = 0; i < 45; i++) confete.push({ x: -40 - Math.random() * 300, y: Math.random() * X.h, vx: 14 + Math.random() * 10, vy: (Math.random() - .5) * 2, g: -.01 + Math.random() * .02, atrito: 1, a: Math.random() * 6, va: (Math.random() - .5) * .4, cor: CORES[i % CORES.length] });
  },
  balance() { // começa quando o grito sai de cena, senão fica escondido atrás dele
    grita("Balancê!"); clearTimeout(tBal1); clearTimeout(tBal2); document.body.classList.remove("balance");
    tBal1 = setTimeout(() => { document.body.classList.add("balance"); rajada = .6; }, 1150);
    tBal2 = setTimeout(() => document.body.classList.remove("balance"), 1150 + 2500);
  },
  chuva() { grita("Olha a chuva!"); chuva = true; fimChuva = performance.now() + 5000; },
  cobra() { grita("Olha a cobra!"); cobra = { x: -40, y: X.h * (.62 + Math.random() * .2), v: 6.5, alfa: 1, fuga: false }; },
  mentira() {
    grita("É mentira!"); chuva = false; gotas = gotas.filter(g => g.y > X.h * .5); if (cobra) cobra.fuga = true;
    for (let i = 0; i < 140; i++) confete.push({ x: X.w / 2 + (Math.random() - .5) * 80, y: X.h * .55, vx: (Math.random() - .5) * 18, vy: -6 - Math.random() * 12, a: Math.random() * 6, va: (Math.random() - .5) * .3, cor: CORES[i % CORES.length] });
  },
};
$("falas").addEventListener("click", e => {
  const b = e.target.closest("[data-fala]"); if (!b) return;
  b.classList.add("usada"); FALAS[b.dataset.fala]();
});

/* ---------- laço principal ---------- */
// Cada canvas se mede de novo sempre que o tamanho real dele muda. No Safari (iPhone) o código
// roda antes do CSS ser aplicado e os canvas ainda medem 300x150; medir uma vez só deixava
// varal, fagulhas e efeitos da marcação desenhando num cantinho errado.
montaVaral(); F = ajusta(cvF); X = ajusta(cvX);
const remede = { varal: montaVaral, fagulhas: () => { F = ajusta(cvF); }, fx: () => { X = ajusta(cvX); } };
const tamanhos = new WeakMap();
const observador = new ResizeObserver(entradas => entradas.forEach(({ target, contentRect: { width, height } }) => {
  const antes = tamanhos.get(target);
  if (antes && Math.round(antes.w) === Math.round(width) && Math.round(antes.h) === Math.round(height)) return;
  tamanhos.set(target, { w: width, h: height });
  if (width > 0 && height > 0) remede[target.id]();
}));
[cvV, cvF, cvX].forEach(c => observador.observe(c));
let visivel = true;
new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(hero);
function quadro(ms) {
  const t = ms / 1000;
  rajada *= .985;
  if (visivel) { cordas.forEach(c => passo(c, t)); desenhaVaral(t); if (!reduz) fagulhas(t); }
  efeitos(t);
  requestAnimationFrame(quadro);
}
if (reduz) { desenhaVaral(0); setInterval(() => { const t = performance.now() / 1000; rajada *= .97; cordas.forEach(c => passo(c, t)); desenhaVaral(t); efeitos(t); }, 33); }
else requestAnimationFrame(quadro);
