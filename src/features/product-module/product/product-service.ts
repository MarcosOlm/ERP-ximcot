import { api } from "#/integrations/api/axios";
import {
	productCreateMapper,
	productResponseMapper,
	productUpdateMapper,
} from "./product-mapper";
import type {
	ProductCreateForm,
	ProductListResponse,
	ProductResponse,
	ProductUpdateForm,
	ProductUpdateRequest,
} from "./product-type";
export async function createProduct(input: ProductCreateForm) {
	const { data } = await api.post<ProductResponse>(
		"/products",
		productCreateMapper(input),
	);
	return productResponseMapper(data);
}
export async function updateProduct(
	input: ProductUpdateForm,
	identity: Pick<ProductUpdateRequest, "id">,
) {
	const mapped = productUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<ProductResponse>(
		`/products/${encodeURIComponent(id)}`,
		body,
	);
	return productResponseMapper(data);
}
export async function listProducts() {
	const { data } = await api.get<ProductListResponse>("/products");
	return data.products.map(productResponseMapper);
}
export async function getProduct(id: string) {
	const { data } = await api.get<ProductResponse>(
		`/products/${encodeURIComponent(id)}`,
	);
	return productResponseMapper(data);
}
