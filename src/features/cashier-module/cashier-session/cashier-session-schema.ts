import { z } from "zod";
export const cashierSessionCreateSchema = z.object({
	money: z.number().finite().nonnegative("Informe um valor positivo"),
});
export const cashierSessionUpdateSchema = z.object({
	addCloseInstat: z.boolean(),
	money: z.number().finite().nonnegative("Informe um valor positivo"),
});
