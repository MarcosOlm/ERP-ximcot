import { z } from "zod";
export const operationCreateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	isInput: z.boolean(),
});
export const operationUpdateSchema = z.object({
	name: z.string().min(1, "Campo obrigatório"),
	isInput: z.boolean(),
});
