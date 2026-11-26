import assert from "node:assert/strict";
import { test } from "node:test";
import { QueryClient } from "@tanstack/react-query";
import { httpStatus, isDependencyError } from "./http-error.ts";
import { watchMutationErrors } from "./watch-mutation-errors.ts";

function responseError(status: number, url = "/invoices") {
	return Object.assign(new Error("API error"), {
		isAxiosError: true,
		config: { url },
		response: { status },
	});
}

test("403 de parceiros é uma dependência do lançamento, e 403 da nota é acesso à consulta", () => {
	assert.equal(
		isDependencyError(responseError(403, "/partners?active=true"), "INVOICE"),
		true,
	);
	assert.equal(
		isDependencyError(responseError(403, "/invoices/123"), "INVOICE"),
		false,
	);
	assert.equal(isDependencyError(responseError(403, "/me"), "INVOICE"), false);
	assert.equal(isDependencyError(new Error("render"), "INVOICE"), false);
	assert.equal(httpStatus(new Error("network")), undefined);
});

test("erros nas gravações da página notificam 403 e 500 sem repetir as requisições", async () => {
	const client = new QueryClient();
	const statuses: number[] = [];
	const stop = watchMutationErrors(client, (status) => statuses.push(status));
	let requests = 0;
	for (const status of [403, 500]) {
		const mutation = client.getMutationCache().build(client, {
			mutationFn: async () => {
				requests++;
				throw responseError(status);
			},
		});
		await assert.rejects(mutation.execute(undefined));
	}
	assert.deepEqual(statuses, [403, 500]);
	assert.equal(requests, 2);
	stop();
	client.clear();
});

test("resposta de gravação iniciada em outra página não bloqueia a página atual", async () => {
	const client = new QueryClient();
	const mutation = client.getMutationCache().build(client, {
		mutationFn: async () => {
			throw responseError(403);
		},
	});
	const statuses: number[] = [];
	const stop = watchMutationErrors(client, (status) => statuses.push(status));
	await assert.rejects(mutation.execute(undefined));
	assert.deepEqual(statuses, []);
	stop();
	client.clear();
});

test("sair da página remove a assinatura dos erros de gravação", async () => {
	const client = new QueryClient();
	const statuses: number[] = [];
	const stop = watchMutationErrors(client, (status) => statuses.push(status));
	stop();
	const mutation = client.getMutationCache().build(client, {
		mutationFn: async () => {
			throw responseError(403);
		},
	});
	await assert.rejects(mutation.execute(undefined));
	assert.deepEqual(statuses, []);
	client.clear();
});
