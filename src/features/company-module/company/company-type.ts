import type { z } from "zod";
import type {
	companyCreateSchema,
	companyUpdateSchema,
} from "./company-schema";
export type CompanyCreateForm = z.infer<typeof companyCreateSchema>;
export type CompanyUpdateForm = z.infer<typeof companyUpdateSchema>;
export type CompanyCreateRequest = {
	name: string;
	root: string;
};
export type CompanyUpdateRequest = {
	id: string;
	name: string;
	root: string;
};
export type CompanyResponse = {
	id: string;
	name: string;
	root: string;
};
export type Company = CompanyResponse & {};
export type CompanyListResponse = {
	companies: {
		id: string;
		name: string;
		root: string;
	}[];
};
