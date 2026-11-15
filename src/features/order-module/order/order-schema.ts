import { z } from "zod";
export const orderCreateSchema = z.object({
	sellerForeignId: z.string().min(1, "Campo obrigatório"),
	clientForeignId: z.string().min(1, "Campo obrigatório"),
	operationForeignId: z.string().min(1, "Campo obrigatório"),
	branchForeignId: z.string().min(1, "Campo obrigatório"),
});
export const orderUpdateSchema = z.object({
	invoiceForeignId: z.string().nullable(),
	sellerForeignId: z.string().min(1, "Campo obrigatório"),
	clientForeignId: z.string().min(1, "Campo obrigatório"),
	operationForeignId: z.string().min(1, "Campo obrigatório"),
	branchForeignId: z.string().min(1, "Campo obrigatório"),
});
