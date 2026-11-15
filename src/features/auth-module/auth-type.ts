import type z from "zod";
import type {
	selectBranchRequestSchema,
	signInRequestSchema,
} from "./auth-schema";

export type SignInRequestInputDto = z.infer<typeof signInRequestSchema>;

export type SignInRequestOutputDto = {
	username: string;
	password: string;
};

export type SelectBranchRequestInputDto = z.infer<
	typeof selectBranchRequestSchema
>;

export type SelectBranchRequestOutputDto = {
	id: string;
};

export type SelectBranchResponseInputDto = {
	token: string;
};

export type SelectBranchResponseOutputDto = {
	token: string;
};
