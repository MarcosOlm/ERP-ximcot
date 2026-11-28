import { z } from "zod";
import { cnpjRootSchema } from "#/lib/field-validation";
export const companyCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	root: cnpjRootSchema,
});
export const companyUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	root: cnpjRootSchema,
});
