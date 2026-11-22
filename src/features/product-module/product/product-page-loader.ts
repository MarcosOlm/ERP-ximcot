import type { QueryClient } from "@tanstack/react-query";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import { productTypesOptions } from "../product-type/product-type-hook";
export async function loadProductFormData(client: QueryClient) {
	const [partners, types] = await Promise.all([
		client.ensureQueryData(partnersOptions()),
		client.ensureQueryData(productTypesOptions()),
	]);
	return {
		partners: partners.filter((partner) =>
			partner.partnerItems.some(
				(item) => item.isEnable && item.partnerType.name === "MANUFACTOR",
			),
		),
		types,
	};
}
