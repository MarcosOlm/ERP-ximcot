import assert from "node:assert/strict";
import { test } from "node:test";
import { type ProductMovement, productHistory } from "./product-history.ts";

function movement(
	id: string,
	isInput: boolean,
	quantity: number,
	productId = "product",
): ProductMovement {
	return {
		id: "invoice",
		invoiceNumber: 1,
		operation: { id: "operation", name: "Operação", isInput },
		emitter: { id: "emitter", name: "Emitente" },
		addressee: { id: "addressee", name: "Destinatário" },
		invoiceItems: {
			id,
			quantity,
			unitPrice: 100,
			deposit: { id: "deposit", name: "Depósito" },
			product: { id: productId },
		},
	};
}

test("saldo soma entradas e subtrai saídas apenas do produto selecionado", () => {
	const result = productHistory(
		[
			movement("input", true, 10),
			movement("output", false, 4),
			movement("other", true, 1000, "other-product"),
		],
		"product",
	);
	assert.equal(result.inputs, 10);
	assert.equal(result.outputs, 4);
	assert.equal(result.balance, 6);
	assert.deepEqual(
		result.items.map((item) => item.invoiceItems.id),
		["input", "output"],
	);
});

test("itens diferentes da mesma nota participam do saldo, inclusive fracionados", () => {
	const result = productHistory(
		[movement("first", true, 1.5), movement("second", true, 2.25)],
		"product",
	);
	assert.equal(result.items.length, 2);
	assert.equal(result.balance, 3.75);
});

test("histórico vazio tem saldo zero e saídas podem deixar saldo negativo", () => {
	assert.deepEqual(productHistory([], "product"), {
		items: [],
		inputs: 0,
		outputs: 0,
		balance: 0,
	});
	assert.equal(
		productHistory([movement("output", false, 3)], "product").balance,
		-3,
	);
});
