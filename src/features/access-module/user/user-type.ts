import type { z } from "zod";
import type { userCreateSchema, userUpdateSchema } from "./user-schema";
export type UserCreateForm = z.infer<typeof userCreateSchema>;
export type UserUpdateForm = z.infer<typeof userUpdateSchema>;
export type UserCreateRequest = {
	username: string;
	document: string;
	email: string;
	telephone: string;
	password: string;
};
export type UserUpdateRequest = {
	id: string;
	username: string;
	document: string;
	email: string;
	telephone: string;
	password: string;
};
export type UserResponse = {
	id: string;
	username: string;
	document: string;
	email: string;
	telephone: string;
	permissions: {
		isEnable: boolean;
		module: {
			id: string;
			applicationModule: string;
		};
		permissionMethod: {
			id: string;
			method: string;
		};
	}[];
	employments: {
		isEnable: boolean;
		company: {
			id: string;
			name: string;
			root: string;
		};
	}[];
};
export type User = UserResponse & {};
export type UserListResponse = {
	users: {
		id: string;
		username: string;
		document: string;
		email: string;
		telephone: string;
		permissions: {
			isEnable: boolean;
			module: {
				id: string;
				applicationModule: string;
			};
			permissionMethod: {
				id: string;
				method: string;
			};
		}[];
		employments: {
			isEnable: boolean;
			company: {
				id: string;
				name: string;
				root: string;
			};
		}[];
	}[];
};
