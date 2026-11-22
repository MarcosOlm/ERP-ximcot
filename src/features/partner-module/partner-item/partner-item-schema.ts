import { z } from "zod";
export const partnerItemCreateSchema = z.object({
	partnerForeignId: z.string().min(1, "Campo obrigatório"),
	partnerTypeForeignId: z.string().min(1, "Campo obrigatório"),
});
export const partnerItemUpdateSchema = z.object({
	partnerForeignId: z.string().min(1, "Campo obrigatório"),
	partnerTypeForeignId: z.string().min(1, "Campo obrigatório"),
	isEnable: z.boolean(),
});
