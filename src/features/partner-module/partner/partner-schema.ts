import { z } from "zod";
import { stateSchema } from "#/lib/brazilian-states";
import {
	documentSchema,
	optionalEmailSchema,
	optionalTelephoneSchema,
} from "#/lib/field-validation";
export const partnerCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	companyName: z.string().min(1, "Campo obrigatório"),
	document: documentSchema,
	email: optionalEmailSchema,
	telephone: optionalTelephoneSchema,
	cepCode: z.string().min(1, "Campo obrigatório"),
	street: z.string().min(1, "Campo obrigatório"),
	homeNumber: z.string().min(1, "Campo obrigatório"),
	state: stateSchema,
	city: z.string().min(1, "Campo obrigatório"),
	neighborhood: z.string().min(1, "Campo obrigatório"),
	addressComplementInfo: z.string().nullable(),
	additionalAddressInfo: z.string().nullable(),
	partnerTypeForeignId: z.array(z.string().min(1)),
});
export const partnerUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	companyName: z.string().min(1, "Campo obrigatório"),
	document: documentSchema,
	email: optionalEmailSchema,
	telephone: optionalTelephoneSchema,
	cepCode: z.string().min(1, "Campo obrigatório"),
	street: z.string().min(1, "Campo obrigatório"),
	homeNumber: z.string().min(1, "Campo obrigatório"),
	state: stateSchema,
	city: z.string().min(1, "Campo obrigatório"),
	neighborhood: z.string().min(1, "Campo obrigatório"),
	addressComplementInfo: z.string().nullable(),
	additionalAddressInfo: z.string().nullable(),
	isEnable: z.boolean(),
});
