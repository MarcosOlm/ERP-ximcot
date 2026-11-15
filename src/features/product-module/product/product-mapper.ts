import type {
	Product,
	ProductCreateForm,
	ProductCreateRequest,
	ProductResponse,
	ProductUpdateForm,
	ProductUpdateRequest,
} from "./product-type";
export const productCreateMapper = (
	input: ProductCreateForm,
): ProductCreateRequest => ({
	code: input.code,
	description: input.description,
	manufactorCode: input.manufactorCode,
	brand: input.brand || null,
	observation: input.observation || null,
	ncm: input.ncm,
	manufactorForeignId: input.manufactorForeignId,
	taxForeignId: input.taxForeignId,
	productTypeForeignId: input.productTypeForeignId,
});
export const productUpdateMapper = (
	input: ProductUpdateForm,
	identity: Pick<ProductUpdateRequest, "id">,
): ProductUpdateRequest => ({
	id: identity.id,
	code: input.code,
	description: input.description,
	manufactorCode: input.manufactorCode,
	brand: input.brand || null,
	observation: input.observation || null,
	ncm: input.ncm,
	isEnable: input.isEnable,
	manufactorForeignId: input.manufactorForeignId,
	taxForeignId: input.taxForeignId,
	productTypeForeignId: input.productTypeForeignId,
});
export const productResponseMapper = (input: ProductResponse): Product => ({
	id: input.id,
	code: input.code,
	description: input.description,
	manufactorCode: input.manufactorCode,
	brand: input.brand,
	observation: input.observation,
	ncm: input.ncm,
	isEnable: input.isEnable,
	manufactor: input.manufactor,
	tax: input.tax,
	productType: input.productType,

	manufactorForeignId: input.manufactor?.id,
	taxForeignId: input.tax?.id,
	productTypeForeignId: input.productType?.id,
});
