// Funções puras da agenda, sorteios e links. Testadas em tests/agenda.test.js.

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const SEMANA = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

/** "AAAA-MM-DD" -> Date local à meia-noite (new Date("AAAA-MM-DD") seria UTC e voltaria um dia no Brasil). */
export function lerData(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d);
}

const soDia = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Passou só a partir do dia seguinte: evento de hoje ainda aparece como próximo. */
export function ehPassado(evento, hoje) {
  return lerData(evento.data) < soDia(hoje);
}

export function separarAgenda(eventos, hoje) {
  const ordem = (a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : 0);
  const proximos = eventos.filter(e => !ehPassado(e, hoje)).sort(ordem);
  const passados = eventos.filter(e => ehPassado(e, hoje)).sort((a, b) => ordem(b, a));
  return { proximos, passados };
}

export function formatarData(iso) {
  const d = lerData(iso);
  return { dia: String(d.getDate()).padStart(2, "0"), mes: MESES[d.getMonth()], semana: SEMANA[d.getDay()] };
}

/** Ativo até o fim do dia de encerramento. */
export function sorteiosAtivos(sorteios, hoje) {
  return sorteios.filter(s => lerData(s.encerra) >= soDia(hoje));
}

/** Link ainda não configurado ("" ou "[[...]]") não vira botão. */
export function linkValido(url) {
  return typeof url === "string" && /^https?:\/\//.test(url) && !url.includes("[[");
}
