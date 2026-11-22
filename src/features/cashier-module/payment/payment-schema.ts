import { z } from "zod";
export const paymentCreateSchema = z.object({
	totalValue: z.number().finite().nonnegative("Informe um valor positivo"),
	bankAccountForeignId: z.string().min(1, "Campo obrigatório"),
	cashierSessionForeignId: z.string().nullable(),
	invoiceForeignId: z.string().min(1, "Campo obrigatório"),
});
export const paymentUpdateSchema = z.object({
	totalValue: z.number().finite().nonnegative("Informe um valor positivo"),
	bankAccountForeignId: z.string().min(1, "Campo obrigatório"),
	cashierSessionForeignId: z.string().nullable(),
	invoiceForeignId: z.string().min(1, "Campo obrigatório"),
});
