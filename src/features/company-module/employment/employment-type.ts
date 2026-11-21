import type { z } from "zod";
import type {
	employmentCreateSchema,
	employmentUpdateSchema,
} from "./employment-schema";
export type EmploymentCreateForm = z.infer<typeof employmentCreateSchema>;
export type EmploymentUpdateForm = z.infer<typeof employmentUpdateSchema>;
export type EmploymentCreateRequest = {
	userForeignId: string;
	branchForeignId: string;
};
export type EmploymentUpdateRequest = {
	userForeignId: string;
	branchForeignId: string;
	isEnable?: boolean;
};
export type EmploymentResponse = {
	isEnable: boolean;
	branch: {
		id: string;
		name: string;
	};
};
export type Employment = EmploymentResponse & { id: string };
