import { z } from "zod";
export const paymentItemCreateSchema = z.object({
	paymentForeignId: z.string().min(1, "Campo obrigatório"),
	paymentMethodForeignId: z.string().min(1, "Campo obrigatório"),
	paymentDate: z.string().min(1, "Campo obrigatório"),
	installmentPrice: z
		.number()
		.finite()
		.nonnegative("Informe um valor positivo"),
	isPaid: z.string().min(1, "Campo obrigatório"),
});
export const paymentItemUpdateSchema = z.object({
	paymentForeignId: z.string().min(1, "Campo obrigatório"),
	paymentMethodForeignId: z.string().min(1, "Campo obrigatório"),
	paymentDate: z.string().min(1, "Campo obrigatório"),
	installmentPrice: z
		.number()
		.finite()
		.nonnegative("Informe um valor positivo"),
	isPaid: z.string().min(1, "Campo obrigatório"),
});
