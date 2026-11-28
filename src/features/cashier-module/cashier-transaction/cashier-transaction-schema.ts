import { z } from "zod";
import { dateSchema } from "#/lib/field-validation";
export const cashierTransactionCreateSchema = z.object({
	instant: dateSchema,
	value: z.number().finite().nonnegative("Informe um valor positivo"),
	transactionMethodForeignId: z.string().min(1, "Campo obrigatório"),
});
export const cashierTransactionUpdateSchema = z.object({
	instant: dateSchema,
	value: z.number().finite().nonnegative("Informe um valor positivo"),
	transactionMethodForeignId: z.string().min(1, "Campo obrigatório"),
});
