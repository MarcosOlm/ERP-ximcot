import { z } from "zod";
import { cnpjSchema } from "#/lib/field-validation";
export const branchCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	branchOrder: z.string().min(1, "Campo obrigatório"),
	document: cnpjSchema,
	companyForeignId: z.string().min(1, "Campo obrigatório"),
});
export const branchUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	branchOrder: z.string().min(1, "Campo obrigatório"),
	document: cnpjSchema,
	companyForeignId: z.string().min(1, "Campo obrigatório"),
});
