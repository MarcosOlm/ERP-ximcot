import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createSeller,
	getSeller,
	listSellers,
	updateSeller,
} from "./seller-service";
import type { SellerUpdateForm, SellerUpdateRequest } from "./seller-type";
export const sellersOptions = () =>
	queryOptions({
		queryKey: ["order-module", "seller", companyTokenStore.getState().token],
		queryFn: listSellers,
	});
export const sellerOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"order-module",
			"seller",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getSeller(id),
		enabled: !!id,
	});
export function useCreateSeller() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createSeller,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}
export function useUpdateSeller() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: SellerUpdateForm;
			identity: Pick<SellerUpdateRequest, "id">;
		}) => updateSeller(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}
