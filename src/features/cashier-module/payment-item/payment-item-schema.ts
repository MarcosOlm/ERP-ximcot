import { z } from "zod";
import { dateSchema } from "#/lib/field-validation";
export const paymentItemCreateSchema = z.object({
	paymentForeignId: z.string().min(1, "Campo obrigatório"),
	paymentMethodForeignId: z.string().min(1, "Campo obrigatório"),
	paymentDate: dateSchema,
	installmentPrice: z
		.number()
		.finite()
		.nonnegative("Informe um valor positivo"),
	isPaid: z.string().min(1, "Campo obrigatório"),
});
export const paymentItemUpdateSchema = z.object({
	paymentForeignId: z.string().min(1, "Campo obrigatório"),
	paymentMethodForeignId: z.string().min(1, "Campo obrigatório"),
	paymentDate: dateSchema,
	installmentPrice: z
		.number()
		.finite()
		.nonnegative("Informe um valor positivo"),
	isPaid: z.string().min(1, "Campo obrigatório"),
});
