import { z } from "zod";

export const signInRequestSchema = z.object({
	username: z.string(),
	password: z.string(),
});

export const selectBranchRequestSchema = z.object({
	branchId: z.string().min(1, "Selecione uma filial"),
});
