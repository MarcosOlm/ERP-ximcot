import assert from "node:assert/strict";
import { test } from "node:test";
import { employmentBranches } from "./auth-mapper.ts";
import {
	canViewRoute,
	hasPermission,
	routeModule,
} from "./auth-permissions.ts";
import type { UserSession } from "./auth-type.ts";

const session: UserSession = {
	username: "consulta",
	permissions: [
		{
			isEnable: true,
			module: { id: "product", applicationModule: "PRODUCT" },
			permissionMethod: { id: "get", method: "GET" },
		},
		{
			isEnable: false,
			module: { id: "product", applicationModule: "PRODUCT" },
			permissionMethod: { id: "put", method: "PUT" },
		},
	],
	employments: [
		{ isEnable: true, branch: { id: "active", name: "Filial ativa" } },
		{ isEnable: false, branch: { id: "inactive", name: "Filial inativa" } },
	],
};

test("seleção lista somente filiais com vínculo habilitado", () => {
	assert.deepEqual(employmentBranches(session), [
		session.employments[0].branch,
	]);
	assert.deepEqual(employmentBranches({ ...session, employments: [] }), []);
});

test("consulta permite o menu e os detalhes, sem autorizar alteração", () => {
	assert.equal(canViewRoute(session, "/produtos"), true);
	assert.equal(canViewRoute(session, "/produtos/123"), true);
	assert.equal(hasPermission(session, "PRODUCT", "PUT"), false);
	assert.equal(hasPermission(session, "PRODUCT", "POST"), false);
});

test("permissões ausentes ou desabilitadas não concedem acesso", () => {
	assert.equal(canViewRoute(undefined, "/produtos"), false);
	assert.equal(canViewRoute(session, "/usuarios"), false);
	assert.equal(canViewRoute(session, "/rota-desconhecida"), false);
	assert.equal(
		canViewRoute(
			{
				...session,
				permissions: session.permissions.map((permission) => ({
					...permission,
					isEnable: false,
				})),
			},
			"/produtos",
		),
		false,
	);
});

test("permissão de escrita não implica permissão de consulta", () => {
	const writer = {
		...session,
		permissions: [{ ...session.permissions[1], isEnable: true }],
	};
	assert.equal(hasPermission(writer, "PRODUCT", "PUT"), true);
	assert.equal(canViewRoute(writer, "/produtos"), false);
});

test("rotas usam os módulos das entidades do backend", () => {
	const routes = {
		"/usuarios": "ACCESS",
		"/colaboradores": "PARTNER",
		"/vendedor": "ORDER",
		"/empresas": "COMPANY",
		"/filiais": "COMPANY",
		"/conta-bancaria": "COMPANY",
		"/produtos": "PRODUCT",
		"/tipo-produto": "PRODUCT",
		"/depositos": "INVOICE",
		"/operacoes": "INVOICE",
		"/lancamentos": "INVOICE",
		"/orcamentos": "ORDER",
		"/frente-caixa": "CASHIER",
		"/frente-caixa/sessoes/123": "CASHIER",
		"/frente-caixa/tipos-movimentacao": "CASHIER",
		"/formas-pagamento": "CASHIER",
		"/contas-pagar": "INVOICE",
		"/contas-receber": "INVOICE",
	};
	for (const [route, module] of Object.entries(routes)) {
		assert.equal(routeModule(route), module, route);
	}
});
