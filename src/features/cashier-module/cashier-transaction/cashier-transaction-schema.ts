import { z } from "zod";
export const cashierTransactionCreateSchema = z.object({
	instant: z.string().min(1, "Campo obrigatório"),
	value: z.number().finite().nonnegative("Informe um valor positivo"),
	transactionMethodForeignId: z.string().min(1, "Campo obrigatório"),
});
export const cashierTransactionUpdateSchema = z.object({
	instant: z.string().min(1, "Campo obrigatório"),
	value: z.number().finite().nonnegative("Informe um valor positivo"),
	transactionMethodForeignId: z.string().min(1, "Campo obrigatório"),
});
