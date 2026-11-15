import { z } from "zod";
export const invoiceItemCreateSchema = z.object({
	invoiceForeignId: z.string().min(1, "Campo obrigatório"),
	quantity: z
		.number()
		.finite()
		.positive("Informe uma quantidade maior que zero"),
	unitPrice: z.number().finite().nonnegative("Informe um valor positivo"),
	icms: z.number().finite().nonnegative("Informe um valor positivo"),
	ipi: z.number().finite().nonnegative("Informe um valor positivo"),
	depositForeignId: z.string().min(1, "Campo obrigatório"),
	productForeignId: z.string().min(1, "Campo obrigatório"),
});
export const invoiceItemUpdateSchema = z.object({
	invoiceForeignId: z.string().min(1, "Campo obrigatório"),
	quantity: z
		.number()
		.finite()
		.positive("Informe uma quantidade maior que zero"),
	unitPrice: z.number().finite().nonnegative("Informe um valor positivo"),
	icms: z.number().finite().nonnegative("Informe um valor positivo"),
	ipi: z.number().finite().nonnegative("Informe um valor positivo"),
	depositForeignId: z.string().min(1, "Campo obrigatório"),
	productForeignId: z.string().min(1, "Campo obrigatório"),
});
