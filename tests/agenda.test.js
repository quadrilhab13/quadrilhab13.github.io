import { test } from "node:test";
import assert from "node:assert/strict";
import { lerData, ehPassado, separarAgenda, formatarData, sorteiosAtivos, linkValido } from "../js/agenda.js";

const hoje = lerData("2027-06-12");

test("lerData lê AAAA-MM-DD como data local (sem pular de dia pelo fuso)", () => {
  const d = lerData("2027-06-12");
  assert.equal(d.getFullYear(), 2027);
  assert.equal(d.getMonth(), 5);
  assert.equal(d.getDate(), 12);
});

test("ehPassado: evento de hoje não passou; ontem passou; amanhã não", () => {
  assert.equal(ehPassado({ data: "2027-06-12" }, hoje), false);
  assert.equal(ehPassado({ data: "2027-06-11" }, hoje), true);
  assert.equal(ehPassado({ data: "2027-06-13" }, hoje), false);
});

test("ehPassado ignora a hora de hoje", () => {
  const noite = new Date(2027, 5, 12, 23, 59);
  assert.equal(ehPassado({ data: "2027-06-12" }, noite), false);
});

test("separarAgenda ordena próximos crescente e passados decrescente, sem mutar", () => {
  const eventos = [{ data: "2027-06-13" }, { data: "2027-06-01" }, { data: "2027-06-20" }, { data: "2027-06-11" }];
  const copia = structuredClone(eventos);
  const { proximos, passados } = separarAgenda(eventos, hoje);
  assert.deepEqual(proximos.map(e => e.data), ["2027-06-13", "2027-06-20"]);
  assert.deepEqual(passados.map(e => e.data), ["2027-06-11", "2027-06-01"]);
  assert.deepEqual(eventos, copia);
});

test("separarAgenda com lista vazia", () => {
  assert.deepEqual(separarAgenda([], hoje), { proximos: [], passados: [] });
});

test("formatarData em pt-BR", () => {
  assert.deepEqual(formatarData("2027-06-12"), { dia: "12", mes: "jun", semana: "sáb" });
  assert.deepEqual(formatarData("2027-01-05"), { dia: "05", mes: "jan", semana: "ter" });
});

test("sorteiosAtivos: o dia do encerramento ainda conta", () => {
  const s = [{ encerra: "2027-06-12" }, { encerra: "2027-06-11" }, { encerra: "2027-07-01" }];
  assert.equal(sorteiosAtivos(s, hoje).length, 2);
});

test("linkValido", () => {
  assert.equal(linkValido(""), false);
  assert.equal(linkValido("[[LINK FORMS]]"), false);
  assert.equal(linkValido(undefined), false);
  assert.equal(linkValido("https://forms.gle/abc"), true);
});

import { textoFalta, momentoEvento, formatarHora, preenchido } from "../js/agenda.js";

test("textoFalta conta só dias, não horas", () => {
  const noite = new Date(2027, 5, 12, 23, 0);
  assert.equal(textoFalta({ data: "2027-06-11" }, noite), "Já aconteceu");
  assert.equal(textoFalta({ data: "2027-06-12" }, noite), "É hoje!");
  assert.equal(textoFalta({ data: "2027-06-13" }, noite), "É amanhã");
  assert.equal(textoFalta({ data: "2027-06-25" }, noite), "Faltam 13 dias");
});

test("momentoEvento junta data e hora local", () => {
  const d = momentoEvento({ data: "2027-06-12", hora: "20:30" });
  assert.deepEqual([d.getDate(), d.getHours(), d.getMinutes()], [12, 20, 30]);
  assert.equal(momentoEvento({ data: "2027-06-12" }).getHours(), 0);
});

test("formatarHora", () => {
  assert.equal(formatarHora("20:00"), "20h");
  assert.equal(formatarHora("20:30"), "20h30");
  assert.equal(formatarHora(""), "");
  assert.equal(formatarHora(undefined), "");
});

test("preenchido esconde o que ainda é [[A PREENCHER]]", () => {
  assert.equal(preenchido("[[A PREENCHER]]"), false);
  assert.equal(preenchido(""), false);
  assert.equal(preenchido(undefined), false);
  assert.equal(preenchido("Fundação da quadrilha"), true);
  assert.equal(preenchido(5), true);
});

import { eventoValido, destaqueTopo } from "../js/agenda.js";

test("eventoValido recusa data ou hora digitadas fora do formato", () => {
  assert.equal(eventoValido({ data: "2027-06-12", hora: "20:00" }), true);
  assert.equal(eventoValido({ data: "2027-06-12" }), true);
  assert.equal(eventoValido({ data: "12/06/2027" }), false);
  assert.equal(eventoValido({ data: "2027-06-12", hora: "20h" }), false);
  assert.equal(eventoValido({ data: "2027-02-31" }), false);
});

test("separarAgenda ignora evento com data inválida", () => {
  const { proximos, passados } = separarAgenda([{ data: "12/06/2027" }, { data: "2027-06-20" }], hoje);
  assert.deepEqual(proximos.map(e => e.data), ["2027-06-20"]);
  assert.equal(passados.length, 0);
});

test("destaqueTopo: no dia do evento diz que é hoje, mesmo depois do horário", () => {
  const depois = new Date(2027, 5, 12, 23, 0);
  const ev = [{ data: "2027-06-12", hora: "20:00", titulo: "Arraiá" }];
  assert.deepEqual(destaqueTopo(ev, depois), { tipo: "hoje", evento: ev[0] });
  assert.equal(destaqueTopo([{ data: "2027-06-12", titulo: "Sem hora" }], depois).tipo, "hoje");
});

test("destaqueTopo: conta até o próximo evento futuro; nada quando a agenda acabou", () => {
  const agora = new Date(2027, 5, 10, 12, 0);
  const d = destaqueTopo([{ data: "2027-06-01" }, { data: "2027-06-15", hora: "21:00" }], agora);
  assert.equal(d.tipo, "contagem");
  assert.equal(d.momento.getTime(), new Date(2027, 5, 15, 21, 0).getTime());
  assert.equal(destaqueTopo([{ data: "2027-06-01" }], agora), null);
});
