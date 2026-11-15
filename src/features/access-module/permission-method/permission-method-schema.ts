import { z } from "zod";
export const permissionMethodCreateSchema = z.object({
	method: z.string().min(1, "Campo obrigatório"),
});
export const permissionMethodUpdateSchema = z.object({
	method: z.string().min(1, "Campo obrigatório"),
});
