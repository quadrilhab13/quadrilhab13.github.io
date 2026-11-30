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
