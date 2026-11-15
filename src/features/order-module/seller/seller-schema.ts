import { z } from "zod";
export const sellerCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	document: z.string().min(1, "Campo obrigatório"),
	email: z.union([z.email("E-mail inválido"), z.literal("")]).nullable(),
	telephone: z.string().nullable(),
});
export const sellerUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	document: z.string().min(1, "Campo obrigatório"),
	email: z.union([z.email("E-mail inválido"), z.literal("")]).nullable(),
	telephone: z.string().nullable(),
	isEnable: z.boolean(),
});
