import { z } from "zod";
export const employmentCreateSchema = z.object({
	userForeignId: z.string().min(1, "Campo obrigatório"),
	companyForeignId: z.string().min(1, "Campo obrigatório"),
});
export const employmentUpdateSchema = z.object({
	isEnable: z.boolean().optional(),
});
