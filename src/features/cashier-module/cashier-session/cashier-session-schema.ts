import { z } from "zod";
export const cashierSessionCreateSchema = z.object({
	money: z.number().finite().nonnegative("Informe um valor positivo"),
});
export const cashierSessionUpdateSchema = z.object({
	openInstant: z.string().min(1, "Campo obrigatório"),
	closeInstant: z.string().nullable(),
	money: z.number().finite().nonnegative("Informe um valor positivo"),
});
