import { z } from "zod";
export const partnerTypeCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
});
export const partnerTypeUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
});
