import { z } from "zod";
export const bankAccountCreateSchema = z.object({
	bank: z.string().min(1, "Campo obrigatório"),
});
export const bankAccountUpdateSchema = z.object({
	bank: z.string().min(1, "Campo obrigatório"),
});
