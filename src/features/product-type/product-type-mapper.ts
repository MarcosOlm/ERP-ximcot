import type {
	CreateProductTypeRequestInputDto,
	CreateProductTypeRequestOutputDto,
	ListProductTypesResponseInputDto,
	ListProductTypesResponseOutputDto,
	ProductType,
	ProductTypeResponseInputDto,
} from "./product-type-type";

export const createProductTypeRequestMapper = (
	input: CreateProductTypeRequestInputDto,
): CreateProductTypeRequestOutputDto => {
	return {
		type: input.type,
		isSalable: input.isSalable,
	};
};

export const productTypeResponseMapper = (
	input: ProductTypeResponseInputDto,
): ProductType => {
	return {
		id: input.id,
		type: input.type,
		isSalable: input.isSalable,
	};
};

export const listProductTypesResponseMapper = (
	input: ListProductTypesResponseInputDto,
): ListProductTypesResponseOutputDto => {
	return {
		productTypes: input.productTypes.map(productTypeResponseMapper),
	};
};
