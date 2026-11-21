import { z } from "zod";
export const taxCreateSchema = z.object({
	aliquotaIcms: z.number().finite().nonnegative("Informe um valor positivo"),
	aliquotaIpi: z.number().finite().nonnegative("Informe um valor positivo"),
	productOrigin: z.string().min(1, "Campo obrigatório"),
	taxConfiguration: z.string().min(1, "Campo obrigatório"),
	productForeignId: z.string().min(1, "Campo obrigatório"),
});
export const taxUpdateSchema = z.object({
	aliquotaIcms: z.number().finite().nonnegative("Informe um valor positivo"),
	aliquotaIpi: z.number().finite().nonnegative("Informe um valor positivo"),
	productOrigin: z.string().min(1, "Campo obrigatório"),
	taxConfiguration: z.string().min(1, "Campo obrigatório"),
});
