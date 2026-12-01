import type { QueryClient } from "@tanstack/react-query";
import { depositsOptions } from "#/features/invoice-module/deposit/deposit-hook";
import { operationsOptions } from "#/features/invoice-module/operation/operation-hook";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import { productsOptions } from "#/features/product-module/product/product-hook";
import { sellersOptions } from "../seller/seller-hook";
export async function loadOrderFormData(client: QueryClient) {
	const [sellers, partners, allOperations, products, deposits] =
		await Promise.all([
			client.ensureQueryData(sellersOptions()),
			client.ensureQueryData(partnersOptions()),
			client.ensureQueryData(operationsOptions()),
			client.ensureQueryData(productsOptions()),
			client.ensureQueryData(depositsOptions()),
		]);
	return {
		deposits,
		sellers,
		clients: partners.filter((partner) =>
			partner.partnerItems.some(
				(item) => item.isEnable && item.partnerType.name === "CLIENT",
			),
		),
		operations: allOperations.filter((item) => !item.isInput),
		products: products.filter(
			(item) => item.isEnable && item.productType.isSalable,
		),
	};
}
