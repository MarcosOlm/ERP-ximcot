import { api } from "#/integrations/api/axios";
import {
	productTypeCreateMapper,
	productTypeResponseMapper,
	productTypeUpdateMapper,
} from "./product-type-mapper";
import type {
	ProductTypeCreateForm,
	ProductTypeListResponse,
	ProductTypeResponse,
	ProductTypeUpdateForm,
	ProductTypeUpdateRequest,
} from "./product-type-type";
export async function createProductType(input: ProductTypeCreateForm) {
	const { data } = await api.post<ProductTypeResponse>(
		"/product-types",
		productTypeCreateMapper(input),
	);
	return productTypeResponseMapper(data);
}
export async function updateProductType(
	input: ProductTypeUpdateForm,
	identity: Pick<ProductTypeUpdateRequest, "id">,
) {
	const mapped = productTypeUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<ProductTypeResponse>(
		`/product-types/${encodeURIComponent(id)}`,
		body,
	);
	return productTypeResponseMapper(data);
}
export async function listProductTypes() {
	const { data } = await api.get<ProductTypeListResponse>("/product-types");
	return data.productTypes.map(productTypeResponseMapper);
}
export async function getProductType(id: string) {
	const { data } = await api.get<ProductTypeResponse>(
		`/product-types/${encodeURIComponent(id)}`,
	);
	return productTypeResponseMapper(data);
}
