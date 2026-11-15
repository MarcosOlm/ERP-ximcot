import { z } from "zod";
export const branchCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	branchOrder: z.string().min(1, "Campo obrigatório"),
	companyForeignId: z.string().min(1, "Campo obrigatório"),
});
export const branchUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	branchOrder: z.string().min(1, "Campo obrigatório"),
	companyForeignId: z.string().min(1, "Campo obrigatório"),
});
