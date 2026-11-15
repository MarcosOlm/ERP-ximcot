import type {
	ProductType,
	ProductTypeCreateForm,
	ProductTypeCreateRequest,
	ProductTypeResponse,
	ProductTypeUpdateForm,
	ProductTypeUpdateRequest,
} from "./product-type-type";
export const productTypeCreateMapper = (
	input: ProductTypeCreateForm,
): ProductTypeCreateRequest => ({
	type: input.type,
	isSalable: input.isSalable,
});
export const productTypeUpdateMapper = (
	input: ProductTypeUpdateForm,
	identity: Pick<ProductTypeUpdateRequest, "id">,
): ProductTypeUpdateRequest => ({
	id: identity.id,
	type: input.type,
	isSalable: input.isSalable,
});
export const productTypeResponseMapper = (
	input: ProductTypeResponse,
): ProductType => ({
	id: input.id,
	type: input.type,
	isSalable: input.isSalable,
});
