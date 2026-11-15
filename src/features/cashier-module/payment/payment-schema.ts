import { z } from "zod";
export const paymentCreateSchema = z.object({
	instant: z.string().min(1, "Campo obrigatório"),
	totalValue: z.number().finite().nonnegative("Informe um valor positivo"),
	bankAccountForeignId: z.string().min(1, "Campo obrigatório"),
	cashierSessionForeignId: z.string().nullable(),
	invoiceForeignId: z.string().min(1, "Campo obrigatório"),
	branchForeignId: z.string().min(1, "Campo obrigatório"),
	userForeignId: z.string().min(1, "Campo obrigatório"),
});
export const paymentUpdateSchema = z.object({
	instant: z.string().min(1, "Campo obrigatório"),
	totalValue: z.number().finite().nonnegative("Informe um valor positivo"),
	bankAccountForeignId: z.string().min(1, "Campo obrigatório"),
	cashierSessionForeignId: z.string().nullable(),
	invoiceForeignId: z.string().min(1, "Campo obrigatório"),
	branchForeignId: z.string().min(1, "Campo obrigatório"),
	userForeignId: z.string().min(1, "Campo obrigatório"),
});
