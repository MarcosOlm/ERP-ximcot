import assert from "node:assert/strict";
import { test } from "node:test";
import {
	editInstallmentValue,
	type Installment,
	makeInstallments,
	removeInstallment,
} from "./payment-installments.ts";

function row(id: string, value: number, fixed = false): Installment {
	return {
		id,
		value,
		fixed,
		date: "2026-11-25",
		methodId: "pix",
		isPaid: "false",
	};
}
function cents(items: Installment[]) {
	return items.reduce((sum, item) => sum + Math.round(item.value * 100), 0);
}

test("exclusão redistribui os centavos preservando os dados das demais parcelas", () => {
	const rows = [row("a", 33.34), row("b", 33.33), row("c", 33.34)];
	const result = removeInstallment(rows, "a", 10001);
	assert.deepEqual(
		result.map((item) => item.value),
		[50.01, 50],
	);
	assert.equal(cents(result), 10001);
	assert.deepEqual(
		result.map((item) => [item.id, item.date, item.methodId, item.isPaid]),
		rows
			.slice(1)
			.map((item) => [item.id, item.date, item.methodId, item.isPaid]),
	);
	assert.equal(rows[1].value, 33.33);
});

test("exclusão mantém valores fixos e redistribui somente as parcelas livres", () => {
	const fixed = row("fixed", 20, true);
	const result = removeInstallment(
		[fixed, row("remove", 30), row("free", 50)],
		"remove",
		10000,
	);
	assert.deepEqual(result, [fixed, row("free", 80)]);
});

test("exclusão libera a última parcela quando todas as restantes estão fixas", () => {
	const rows = [row("a", 20, true), row("b", 30, true), row("c", 50, true)];
	assert.deepEqual(removeInstallment(rows, "b", 10000), [
		row("a", 20, true),
		row("c", 80),
	]);
	assert.equal(rows[2].fixed, true);
});

test("exclusão da última parcela deixa a tabela vazia sem valores inválidos", () => {
	assert.deepEqual(removeInstallment([row("a", 100)], "a", 10000), []);
});

test("id inexistente preserva as parcelas", () => {
	const rows = [row("a", 60), row("b", 40)];
	assert.deepEqual(removeInstallment(rows, "missing", 10000), rows);
});

test("geração e edição após exclusão continuam fechando o total em centavos", () => {
	const generated = makeInstallments(10001, 4, "pix");
	const removed = removeInstallment(generated, generated[1].id, 10001);
	const edited = editInstallmentValue(removed, 0, 40, 10001);
	assert.equal(cents(edited), 10001);
	assert.equal(edited[0].value, 40);
	assert.equal(edited[0].fixed, true);
});
