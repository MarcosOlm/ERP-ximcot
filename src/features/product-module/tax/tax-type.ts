import type { z } from "zod";
import type { taxCreateSchema, taxUpdateSchema } from "./tax-schema";
export type TaxCreateForm = z.infer<typeof taxCreateSchema>;
export type TaxUpdateForm = z.infer<typeof taxUpdateSchema>;
export type TaxCreateRequest = {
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
	id: string;
	aliquotaIcms: number;
	aliquotaIpi: number;
	productOrigin: string;
	taxConfiguration: string;
};
export type Tax = TaxResponse & {};
export type TaxListResponse = {
	taxs: {
		id: string;
		aliquotaIcms: number;
		aliquotaIpi: number;
		productOrigin: string;
		taxConfiguration: string;
	}[];
};
