import assert from "node:assert/strict";
import { test } from "node:test";
import { formatInput, maskEdit, maskPatterns } from "./input-mask.ts";

test("document masks remove letters, format pasted text and limit the number of digits", () => {
	assert.equal(formatInput("abc123def45678901", "document"), "123.456.789-01");
	assert.equal(
		formatInput("12.345.678/0001-9012345", "document"),
		"12.345.678/0001-90",
	);
	assert.equal(formatInput("12345678000190", "cnpj"), "12.345.678/0001-90");
	assert.equal(formatInput("123456789999", "cnpjRoot"), "12.345.678");
	assert.equal(formatInput("abc", "document"), "");
});

test("telephone mask supports fixed and mobile numbers with DDD and ignores excess digits", () => {
	assert.equal(formatInput("8133334444", "telephone"), "(81) 3333-4444");
	assert.equal(formatInput("81999998888", "telephone"), "(81) 99999-8888");
	assert.equal(
		formatInput("abc819999988881234", "telephone"),
		"(81) 99999-8888",
	);
	assert.equal(
		formatInput("+55 (81) 99999-8888", "telephone"),
		"(81) 99999-8888",
	);
	assert.equal(formatInput("5581999998888", "telephone"), "(81) 99999-8888");
	assert.equal(formatInput("559999988881", "telephone"), "(55) 99999-8888");
});

test("incomplete values fail the input pattern, while full formatted values match", () => {
	for (const [mask, value] of [
		["document", "12345678901"],
		["cnpj", "12345678000190"],
		["cnpjRoot", "12345678"],
		["telephone", "81999998888"],
	] as const) {
		const pattern = new RegExp(`^(?:${maskPatterns[mask]})$`, "v");
		assert.equal(pattern.test(formatInput(value, mask)), true);
		assert.equal(pattern.test(formatInput(value.slice(0, 5), mask)), false);
	}
});

test("backspace and delete across a separator remove the adjacent digit", () => {
	assert.deepEqual(
		maskEdit("123.456", "123456", 3, "deleteContentBackward", "document"),
		{ value: "124.56", cursor: 2 },
	);
	assert.deepEqual(
		maskEdit("123.456", "123456", 3, "deleteContentForward", "document"),
		{ value: "123.56", cursor: 3 },
	);
	assert.deepEqual(
		maskEdit("123.456", "1239.456", 4, "insertText", "document"),
		{ value: "123.945.6", cursor: 5 },
	);
});
