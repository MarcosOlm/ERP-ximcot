import { z } from "zod";
export const invoicePartnersCreateSchema = z.object({
	inoviceForeignId: z.string().min(1, "Campo obrigatório"),
	partnerForeignId: z.string().min(1, "Campo obrigatório"),
});
export const invoicePartnersUpdateSchema = z.object({
	inoviceForeignId: z.string().min(1, "Campo obrigatório"),
	partnerForeignId: z.string().min(1, "Campo obrigatório"),
});
