import { z } from "zod";
export const invoiceCreateSchema = z.object({
	invoiceNumber: z.number().finite().nonnegative("Informe um valor positivo"),
	freight_type: z.string().min(1, "Campo obrigatório"),
	operationForeignId: z.string().min(1, "Campo obrigatório"),
	partnerForeignId: z.string().min(1, "Campo obrigatório"),
	transporterForeignId: z.string().min(1, "Campo obrigatório"),
	branchForeignId: z.string().min(1, "Campo obrigatório"),
	orderForeignId: z.string().nullable(),
	paymentForeignId: z.string().nullable(),
});
export const invoiceUpdateSchema = z.object({
	invoiceNumber: z.number().finite().nonnegative("Informe um valor positivo"),
	freight_type: z.string().min(1, "Campo obrigatório"),
	operationForeignId: z.string().min(1, "Campo obrigatório"),
	partnerForeignId: z.string().min(1, "Campo obrigatório"),
	transporterForeignId: z.string().min(1, "Campo obrigatório"),
	branchForeignId: z.string().min(1, "Campo obrigatório"),
	orderForeignId: z.string().nullable(),
	paymentForeignId: z.string().nullable(),
});
