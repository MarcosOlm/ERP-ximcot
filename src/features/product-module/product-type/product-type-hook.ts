import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createProductType,
	getProductType,
	listProductTypes,
	updateProductType,
} from "./product-type-service";
import type {
	ProductTypeUpdateForm,
	ProductTypeUpdateRequest,
} from "./product-type-type";
export const productTypesOptions = () =>
	queryOptions({
		queryKey: [
			"product-module",
			"product-type",
			companyTokenStore.getState().token,
		],
		queryFn: listProductTypes,
	});
export const productTypeOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"product-module",
			"product-type",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getProductType(id),
		enabled: !!id,
	});
export function useCreateProductType() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createProductType,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["product-module"] });
		},
	});
}
export function useUpdateProductType() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: ProductTypeUpdateForm;
			identity: Pick<ProductTypeUpdateRequest, "id">;
		}) => updateProductType(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["product-module"] });
		},
	});
}
