import { z } from "zod";
export const paymentMethodCreateSchema = z.object({
	method: z.string().min(1, "Campo obrigatório"),
});
export const paymentMethodUpdateSchema = z.object({
	method: z.string().min(1, "Campo obrigatório"),
});
