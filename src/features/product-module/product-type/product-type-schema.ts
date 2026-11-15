import { z } from "zod";
export const productTypeCreateSchema = z.object({
	type: z.string().min(1, "Campo obrigatório"),
	isSalable: z.boolean(),
});
export const productTypeUpdateSchema = z.object({
	type: z.string().min(1, "Campo obrigatório"),
	isSalable: z.boolean(),
});
