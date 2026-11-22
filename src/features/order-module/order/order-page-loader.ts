import type { QueryClient } from "@tanstack/react-query";
import { branchsOptions } from "#/features/company-module/branch/branch-hook";
import { operationsOptions } from "#/features/invoice-module/operation/operation-hook";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import { productsOptions } from "#/features/product-module/product/product-hook";
import { sellersOptions } from "../seller/seller-hook";
export async function loadOrderFormData(client: QueryClient) {
	const [sellers, partners, allOperations, branches, products] =
		await Promise.all([
			client.ensureQueryData(sellersOptions()),
			client.ensureQueryData(partnersOptions()),
			client.ensureQueryData(operationsOptions()),
			client.ensureQueryData(branchsOptions()),
			client.ensureQueryData(productsOptions()),
		]);
	return {
		sellers,
		clients: partners.filter((partner) =>
			partner.partnerItems.some(
				(item) => item.isEnable && item.partnerType.name === "CLIENT",
			),
		),
		operations: allOperations.filter((item) => !item.isInput),
		branches,
		products: products.filter(
			(item) => item.isEnable && item.productType.isSalable,
		),
	};
}
