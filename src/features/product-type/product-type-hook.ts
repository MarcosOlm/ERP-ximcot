import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import { createProductType, listProductTypes } from "./product-type-service";

const productTypesQueryKey = ["product-type", "product-types"] as const;

export const productTypesOptions = () =>
	queryOptions({
		queryKey: [...productTypesQueryKey, companyTokenStore.getState().token],
		queryFn: listProductTypes,
	});

export function useCreateProductType() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createProductType,
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: productTypesQueryKey });
		},
	});
}
