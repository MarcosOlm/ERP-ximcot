import { isAxiosError } from "axios";
import type { PermissionModule } from "../../features/auth-module/auth-permissions";

const resourceModules: Record<string, PermissionModule> = {
	users: "ACCESS",
	modules: "ACCESS",
	permissions: "ACCESS",
	"permission-methods": "ACCESS",
	companies: "COMPANY",
	branches: "COMPANY",
	"bank-accounts": "COMPANY",
	employments: "COMPANY",
	partners: "PARTNER",
	"partner-types": "PARTNER",
	"partner-items": "PARTNER",
	products: "PRODUCT",
	"product-types": "PRODUCT",
	taxs: "PRODUCT",
	invoices: "INVOICE",
	"invoice-items": "INVOICE",
	operations: "INVOICE",
	deposits: "INVOICE",
	orders: "ORDER",
	"order-items": "ORDER",
	sellers: "ORDER",
	payments: "CASHIER",
	"payment-items": "CASHIER",
	"payment-methods": "CASHIER",
	"cashier-sessions": "CASHIER",
	"cashier-transactions": "CASHIER",
	"transaction-methods": "CASHIER",
};

export function httpStatus(error: unknown) {
	return isAxiosError(error) ? error.response?.status : undefined;
}

export function isDependencyError(
	error: unknown,
	module: PermissionModule | undefined,
) {
	if (!isAxiosError(error) || !module) return false;
	const resource = error.config?.url
		?.split("?")[0]
		.split("/")
		.filter(Boolean)[0];
	const requestedModule = resource ? resourceModules[resource] : undefined;
	return requestedModule !== undefined && requestedModule !== module;
}
