import { z } from "zod";
export const permissionCreateSchema = z.object({
	userForeignId: z.string().min(1, "Campo obrigatório"),
	moduleForeignId: z.string().min(1, "Campo obrigatório"),
	permissionMethodForeignId: z.string().min(1, "Campo obrigatório"),
	isEnable: z.boolean(),
});
export const permissionUpdateSchema = z.object({
	isEnable: z.boolean(),
});
