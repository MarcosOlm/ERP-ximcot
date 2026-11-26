import { queryOptions } from "@tanstack/react-query";
import { api } from "#/integrations/api/axios";
import { companyTokenStore } from "#/stores/company-token.store";
import type { ProductMovement } from "./product-history";

export const productHistoryOptions = (productId: string) =>
	queryOptions({
		queryKey: [
			"invoice-module",
			"product-history",
			companyTokenStore.getState().token,
			productId,
		],
		queryFn: async () => {
			const { data } = await api.get<{ invoices: ProductMovement[] }>(
				`/invoices/product/${encodeURIComponent(productId)}`,
			);
			return data.invoices;
		},
		enabled: !!productId,
	});
