import { z } from "zod";
import { dateSchema } from "#/lib/field-validation";
export const cashierSessionCreateSchema = z.object({
	money: z.number().finite().nonnegative("Informe um valor positivo"),
});
export const cashierSessionUpdateSchema = z.object({
	openInstant: dateSchema,
	closeInstant: z.union([dateSchema, z.literal("")]).nullable(),
	money: z.number().finite().nonnegative("Informe um valor positivo"),
});
