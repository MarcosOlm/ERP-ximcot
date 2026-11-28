import { z } from "zod";
import {
	documentSchema,
	optionalEmailSchema,
	optionalTelephoneSchema,
} from "#/lib/field-validation";
export const sellerCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	document: documentSchema,
	email: optionalEmailSchema,
	telephone: optionalTelephoneSchema,
});
export const sellerUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	document: documentSchema,
	email: optionalEmailSchema,
	telephone: optionalTelephoneSchema,
	isEnable: z.boolean(),
});
