import type { z } from "zod";
import type {
	productTypeCreateSchema,
	productTypeUpdateSchema,
} from "./product-type-schema";
export type ProductTypeCreateForm = z.infer<typeof productTypeCreateSchema>;
export type ProductTypeUpdateForm = z.infer<typeof productTypeUpdateSchema>;
export type ProductTypeCreateRequest = {
	type: string;
	isSalable: boolean;
};
export type ProductTypeUpdateRequest = {
	id: string;
	type: string;
	isSalable: boolean;
};
export type ProductTypeResponse = {
	id: string;
	type: string;
	isSalable: boolean;
};
export type ProductType = ProductTypeResponse & {};
export type ProductTypeListResponse = {
	productTypes: {
		id: string;
		type: string;
		isSalable: boolean;
	}[];
};
