import { isAxiosError } from "axios";
import { api } from "#/integrations/api/axios";
import type { ProductFilters } from "#/lib/list-query";
import { fetchList } from "#/lib/list-service";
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
export async function listProducts(filters: ProductFilters = {}) {
	const items = await fetchList<ProductListResponse["products"][number]>(
		"/products",
		"products",
		filters,
	);
	return items.map(productResponseMapper);
}
export async function getProduct(id: string) {
	const { data } = await api.get<ProductResponse>(
		`/products/${encodeURIComponent(id)}`,
	);
	return productResponseMapper(data);
}

export async function getLastProductCode(): Promise<string> {
	try {
		const { data } = await api.get<{ lastProductCode: string }>(
			"/products/last-code",
		);
		return data.lastProductCode;
	} catch (error) {
		if (isAxiosError(error) && error.response?.status === 404) return "0";
		throw error;
	}
}
