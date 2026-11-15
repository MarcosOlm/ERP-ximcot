import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import { createTax, getTax, listTaxs, updateTax } from "./tax-service";
import type { TaxUpdateForm, TaxUpdateRequest } from "./tax-type";
export const taxsOptions = () =>
	queryOptions({
		queryKey: ["product-module", "tax", companyTokenStore.getState().token],
		queryFn: listTaxs,
	});
export const taxOptions = (id: string) =>
	queryOptions({
		queryKey: ["product-module", "tax", companyTokenStore.getState().token, id],
		queryFn: () => getTax(id),
		enabled: !!id,
	});
export function useCreateTax() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createTax,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["product-module"] });
		},
	});
}
export function useUpdateTax() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: TaxUpdateForm;
			identity: Pick<TaxUpdateRequest, "id">;
		}) => updateTax(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["product-module"] });
		},
	});
}
