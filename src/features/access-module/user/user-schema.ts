import { z } from "zod";
export const userCreateSchema = z.object({
	username: z.string().min(1, "Campo obrigatório"),
	document: z.string().min(1, "Campo obrigatório"),
	email: z.email("E-mail inválido"),
	telephone: z.string().min(1, "Campo obrigatório"),
	password: z.string().min(1, "Campo obrigatório"),
});
export const userUpdateSchema = z.object({
	username: z.string().min(1, "Campo obrigatório"),
	document: z.string().min(1, "Campo obrigatório"),
	email: z.email("E-mail inválido"),
	telephone: z.string().min(1, "Campo obrigatório"),
	password: z.string(),
});
