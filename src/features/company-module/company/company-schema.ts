import { z } from "zod";
export const companyCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	root: z.string().min(1, "Campo obrigatório"),
});
export const companyUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	root: z.string().min(1, "Campo obrigatório"),
});
