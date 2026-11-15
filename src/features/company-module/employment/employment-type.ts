import type { z } from "zod";
import type {
	employmentCreateSchema,
	employmentUpdateSchema,
} from "./employment-schema";
export type EmploymentCreateForm = z.infer<typeof employmentCreateSchema>;
export type EmploymentUpdateForm = z.infer<typeof employmentUpdateSchema>;
export type EmploymentCreateRequest = {
	userForeignId: string;
	companyForeignId: string;
};
export type EmploymentUpdateRequest = {
	userForeignId: string;
	companyForeignId: string;
	isEnable?: boolean;
};
export type EmploymentResponse = {
	companyForeignId: string;
	isEnable: boolean;
};
export type Employment = EmploymentResponse & { id: string };
