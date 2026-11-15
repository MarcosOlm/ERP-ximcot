import { z } from "zod";
export const moduleCreateSchema = z.object({
	applicationModule: z.string().min(1, "Campo obrigatório"),
});
export const moduleUpdateSchema = z.object({
	applicationModule: z.string().min(1, "Campo obrigatório"),
});
