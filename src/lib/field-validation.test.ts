import assert from "node:assert/strict";
import { test } from "node:test";
import {
	cnpjRootSchema,
	cnpjSchema,
	dateSchema,
	documentSchema,
	emailSchema,
	optionalEmailSchema,
	optionalTelephoneSchema,
	telephoneSchema,
} from "./field-validation.ts";

test("normalizes formatted documents and telephone numbers before submission", () => {
	assert.equal(documentSchema.parse("123.456.789-00"), "12345678900");
	assert.equal(telephoneSchema.parse("+55 (81) 99999-9999"), "5581999999999");
	for (const value of ["", "...", "abc123", "   "]) {
		assert.equal(documentSchema.safeParse(value).success, false);
		assert.equal(telephoneSchema.safeParse(value).success, false);
	}
	assert.equal(optionalTelephoneSchema.parse(null), null);
	assert.equal(optionalTelephoneSchema.parse(""), "");
});

test("validates company roots and branch CNPJ lengths independently", () => {
	assert.equal(cnpjRootSchema.parse("12.345.678"), "12345678");
	assert.equal(cnpjSchema.parse("12.345.678/0001-90"), "12345678000190");
	assert.equal(cnpjSchema.safeParse("12345678").success, false);
	assert.equal(cnpjRootSchema.safeParse("12345678000190").success, false);
});

test("rejects incomplete and oversized documents and telephone numbers on submission", () => {
	for (const value of ["1234567890", "123456789012", "123456789012345"]) {
		assert.equal(documentSchema.safeParse(value).success, false);
	}
	for (const value of ["819999999", "819999999999", "55819999999999"]) {
		assert.equal(telephoneSchema.safeParse(value).success, false);
	}
	assert.equal(telephoneSchema.safeParse("8133334444").success, true);
});

test("normalizes email and preserves optional empty contact fields", () => {
	assert.equal(
		emailSchema.parse("  CLIENTE@EXAMPLE.COM  "),
		"cliente@example.com",
	);
	for (const value of [
		"",
		"nome@",
		"nome@dominio",
		"nome sobrenome@example.com",
	]) {
		assert.equal(emailSchema.safeParse(value).success, false);
	}
	assert.equal(optionalEmailSchema.parse(null), null);
	assert.equal(optionalEmailSchema.parse(""), "");
});

test("rejects impossible calendar dates, including dates JavaScript rolls forward", () => {
	for (const value of [
		"2024-02-29",
		"2026-11-28",
		"2026-11-28T15:30:00.000Z",
		"1795878000000",
	]) {
		assert.equal(dateSchema.safeParse(value).success, true, value);
	}
	for (const value of [
		"",
		"invalida",
		"2026-02-29",
		"2026-04-31",
		"2026-13-01",
		"2026-11-31T12:00:00Z",
	]) {
		assert.equal(dateSchema.safeParse(value).success, false, value);
	}
});
