import type { UserSession } from "./auth-type";

export type PermissionModule =
	| "ACCESS"
	| "COMPANY"
	| "PARTNER"
	| "PRODUCT"
	| "INVOICE"
	| "ORDER"
	| "CASHIER"
	| "IA";

// Modules match the entities and permission checks in the backend.
const routeModules: Record<string, PermissionModule> = {
	usuarios: "ACCESS",
	colaboradores: "PARTNER",
	vendedor: "ORDER",
	empresas: "COMPANY",
	filiais: "COMPANY",
	"conta-bancaria": "COMPANY",
	produtos: "PRODUCT",
	"tipo-produto": "PRODUCT",
	lancamentos: "INVOICE",
	depositos: "INVOICE",
	operacoes: "INVOICE",
	pedido: "ORDER",
	"frente-caixa": "CASHIER",
	"formas-pagamento": "CASHIER",
	"contas-pagar": "CASHIER",
	"contas-receber": "CASHIER",
};

export function routeModule(pathname: string) {
	return routeModules[pathname.split("/")[1]];
}

export function hasPermission(
	session: UserSession | undefined,
	module: PermissionModule,
	method: "GET" | "POST" | "PUT" | "DELETE",
) {
	return (
		session?.permissions.some(
			(permission) =>
				permission.isEnable &&
				permission.module.applicationModule.toUpperCase() === module &&
				permission.permissionMethod.method.toUpperCase() === method,
		) ?? false
	);
}

export function canViewRoute(
	session: UserSession | undefined,
	pathname: string,
) {
	const module = routeModule(pathname);
	return module !== undefined && hasPermission(session, module, "GET");
}
