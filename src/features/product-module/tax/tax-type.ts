import type { z } from "zod";
import type { taxCreateSchema, taxUpdateSchema } from "./tax-schema";
export type TaxCreateForm = z.infer<typeof taxCreateSchema>;
export type TaxUpdateForm = z.infer<typeof taxUpdateSchema>;
export type TaxCreateRequest = {
	productForeignId: string;
	aliquotaIcms: number;
	aliquotaIpi: number;
	productOrigin: string;
	taxConfiguration: string;
};
export type TaxUpdateRequest = {
	id: string;
	aliquotaIcms: number;
	aliquotaIpi: number;
	productOrigin: string;
	taxConfiguration: string;
};
export type TaxResponse = {
	productForeignId: string;
	id: string;
	aliquotaIcms: number;
	aliquotaIpi: number;
	productOrigin: string;
	taxConfiguration: string;
};
export type Tax = TaxResponse & {};
export type TaxListResponse = {
	taxs: {
		productForeignId: string;
		id: string;
		aliquotaIcms: number;
		aliquotaIpi: number;
		productOrigin: string;
		taxConfiguration: string;
	}[];
};
