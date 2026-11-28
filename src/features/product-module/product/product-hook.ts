import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import type { ProductFilters } from "#/lib/list-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createProduct,
	getProduct,
	listProducts,
	updateProduct,
} from "./product-service";
import type { ProductUpdateForm, ProductUpdateRequest } from "./product-type";
export const productsOptions = (filters: ProductFilters = {}) =>
	queryOptions({
		queryKey: [
			"product-module",
			"product",
			companyTokenStore.getState().token,
			filters,
		],
		queryFn: () => listProducts(filters),
	});
export const productOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"product-module",
			"product",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getProduct(id),
		enabled: !!id,
	});
export function useCreateProduct() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createProduct,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["product-module"] });
		},
	});
}
export function useUpdateProduct() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: ProductUpdateForm;
			identity: Pick<ProductUpdateRequest, "id">;
		}) => updateProduct(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["product-module"] });
		},
	});
}
