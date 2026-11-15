import { api } from "#/integrations/api/axios";
import {
	createProductTypeRequestMapper,
	listProductTypesResponseMapper,
	productTypeResponseMapper,
} from "./product-type-mapper";
import {
	listProductTypesResponseSchema,
	productTypeResponseSchema,
} from "./product-type-schema";
import type {
	CreateProductTypeRequestInputDto,
	ListProductTypesResponseOutputDto,
	ProductType,
} from "./product-type-type";

export const createProductType = async (
	data: CreateProductTypeRequestInputDto,
): Promise<ProductType> => {
	const output = createProductTypeRequestMapper(data);
	const response = await api.post<unknown>("/product-types", output);
	const input = productTypeResponseSchema.parse(response.data);

	return productTypeResponseMapper(input);
};

export const listProductTypes =
	async (): Promise<ListProductTypesResponseOutputDto> => {
		const response = await api.get<unknown>("/product-types");
		const input = listProductTypesResponseSchema.parse(response.data);

		return listProductTypesResponseMapper(input);
	};
