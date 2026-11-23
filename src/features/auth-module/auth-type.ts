import type z from "zod";

export type UserSession = {
	username: string;
	permissions: {
		isEnable: boolean;
		module: { id: string; applicationModule: string };
		permissionMethod: { id: string; method: string };
	}[];
	employments: {
		isEnable: boolean;
		branch: { id: string; name: string };
	}[];
};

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
