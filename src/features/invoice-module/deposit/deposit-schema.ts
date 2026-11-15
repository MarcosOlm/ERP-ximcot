import { z } from "zod";
export const depositCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
});
export const depositUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
});
