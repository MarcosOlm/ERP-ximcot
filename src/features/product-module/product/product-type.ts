import type { z } from "zod";
import type {
	productCreateSchema,
	productUpdateSchema,
} from "./product-schema";
export type ProductCreateForm = z.infer<typeof productCreateSchema>;
export type ProductUpdateForm = z.infer<typeof productUpdateSchema>;
export type ProductCreateRequest = {
	code: string;
	description: string;
	manufactorCode: string;
	brand: string | null;
	observation: string | null;
	ncm: string;
	manufactorForeignId: string;
	taxForeignId: string;
	productTypeForeignId: string;
};
export type ProductUpdateRequest = {
	id: string;
	code: string;
	description: string;
	manufactorCode: string;
	brand: string | null;
	observation: string | null;
	ncm: string;
	isEnable: boolean;
	manufactorForeignId: string;
	taxForeignId: string;
	productTypeForeignId: string;
};
export type ProductResponse = {
	id: string;
	code: string;
	description: string;
	manufactorCode: string;
	brand: string | null;
	observation: string | null;
	ncm: string;
	isEnable: boolean;

	manufactor: {
		id: string;
		name: string;
		document: string;
		email: string | null;
		telephone: string | null;
	};
	tax: {
		id: string;
		aliquotaIcms: number;
		aliquotaIpi: number;
		productOrigin: string;
		taxConfiguration: string;
	};
	productType: {
		id: string;
		type: string;
		isSalable: boolean;
	};
};
export type Product = ProductResponse & {
	manufactorForeignId: string;
	taxForeignId: string;
	productTypeForeignId: string;
};
export type ProductListResponse = {
	products: {
		id: string;
		code: string;
		description: string;
		manufactorCode: string;
		brand: string | null;
		observation: string | null;
		ncm: string;
		isEnable: boolean;

		manufactor: {
			id: string;
			name: string;
			document: string;
			email: string | null;
			telephone: string | null;
		};
		tax: {
			id: string;
			aliquotaIcms: number;
			aliquotaIpi: number;
			productOrigin: string;
			taxConfiguration: string;
		};
		productType: {
			id: string;
			type: string;
			isSalable: boolean;
		};
	}[];
};
