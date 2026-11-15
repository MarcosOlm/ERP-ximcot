import type z from "zod";
import type {
	createProductTypeRequestSchema,
	listProductTypesResponseSchema,
	productTypeResponseSchema,
} from "./product-type-schema";

export type CreateProductTypeRequestInputDto = z.infer<
	typeof createProductTypeRequestSchema
>;

export type CreateProductTypeRequestOutputDto = {
	type: string;
	isSalable: boolean;
};

export type ProductTypeResponseInputDto = z.infer<
	typeof productTypeResponseSchema
>;

export type ListProductTypesResponseInputDto = z.infer<
	typeof listProductTypesResponseSchema
>;

export type ProductType = {
	id: string;
	type: string;
	isSalable: boolean;
};

export type ListProductTypesResponseOutputDto = {
	productTypes: ProductType[];
};
