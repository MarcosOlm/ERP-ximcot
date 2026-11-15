import type { QueryClient } from "@tanstack/react-query";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import { productTypesOptions } from "../product-type/product-type-hook";
import { taxsOptions } from "../tax/tax-hook";
export async function loadProductFormData(client: QueryClient) {
	const [partners, types, taxes] = await Promise.all([
		client.ensureQueryData(partnersOptions()),
		client.ensureQueryData(productTypesOptions()),
		client.ensureQueryData(taxsOptions()),
	]);
	return {
		partners: partners.filter((partner) =>
			partner.partnerItems.some(
				(item) => item.partnerType.name === "MANUFACTOR",
			),
		),
		types,
		taxes,
	};
}
