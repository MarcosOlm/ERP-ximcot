import { z } from "zod";
export const productCreateSchema = z.object({
	code: z.string().min(1, "Campo obrigatório"),
	description: z.string().min(1, "Campo obrigatório"),
	manufactorCode: z.string().min(1, "Campo obrigatório"),
	brand: z.string().nullable(),
	observation: z.string().nullable(),
	ncm: z.string().min(1, "Campo obrigatório"),
	manufactorForeignId: z.string().min(1, "Campo obrigatório"),
	taxForeignId: z.string().min(1, "Campo obrigatório"),
	productTypeForeignId: z.string().min(1, "Campo obrigatório"),
});
export const productUpdateSchema = z.object({
	code: z.string().min(1, "Campo obrigatório"),
	description: z.string().min(1, "Campo obrigatório"),
	manufactorCode: z.string().min(1, "Campo obrigatório"),
	brand: z.string().nullable(),
	observation: z.string().nullable(),
	ncm: z.string().min(1, "Campo obrigatório"),
	isEnable: z.boolean(),
	manufactorForeignId: z.string().min(1, "Campo obrigatório"),
	taxForeignId: z.string().min(1, "Campo obrigatório"),
	productTypeForeignId: z.string().min(1, "Campo obrigatório"),
});
