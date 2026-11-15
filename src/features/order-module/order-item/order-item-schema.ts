import { z } from "zod";
export const orderItemCreateSchema = z.object({
	orderForeignId: z.string().min(1, "Campo obrigatório"),
	sellingPrice: z.number().finite().nonnegative("Informe um valor positivo"),
	discount: z.number().finite().nonnegative("Informe um valor positivo"),
	quantity: z
		.number()
		.finite()
		.positive("Informe uma quantidade maior que zero"),
	productCode: z.string().min(1, "Campo obrigatório"),
});
export const orderItemUpdateSchema = z.object({
	orderForeignId: z.string().min(1, "Campo obrigatório"),
	sellingPrice: z.number().finite().nonnegative("Informe um valor positivo"),
	discount: z.number().finite().nonnegative("Informe um valor positivo"),
	quantity: z
		.number()
		.finite()
		.positive("Informe uma quantidade maior que zero"),
	productCode: z.string().min(1, "Campo obrigatório"),
});
