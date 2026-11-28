import { z } from "zod";
import {
	documentSchema,
	emailSchema,
	telephoneSchema,
} from "#/lib/field-validation";
export const userCreateSchema = z.object({
	username: z.string().min(1, "Campo obrigatório"),
	document: documentSchema,
	email: emailSchema,
	telephone: telephoneSchema,
	password: z.string().min(1, "Campo obrigatório"),
});
export const userUpdateSchema = z.object({
	username: z.string().min(1, "Campo obrigatório"),
	document: documentSchema,
	email: emailSchema,
	telephone: telephoneSchema,
	password: z.string(),
});
