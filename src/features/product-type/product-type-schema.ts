import { z } from "zod";

export const createProductTypeRequestSchema = z.object({
	type: z.string().trim().min(1, "Informe o tipo de produto"),
	isSalable: z.boolean(),
});

export const productTypeResponseSchema = z.object({
	id: z.string(),
	type: z.string(),
	isSalable: z.boolean(),
});

export const listProductTypesResponseSchema = z.object({
	productTypes: z.array(productTypeResponseSchema),
});
