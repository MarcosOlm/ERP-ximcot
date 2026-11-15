import { z } from "zod";
export const transactionMethodCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	isIncome: z.boolean(),
	isNegative: z.boolean(),
});
export const transactionMethodUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	isIncome: z.boolean(),
	isNegative: z.boolean(),
});
