import type { z } from "zod";
import type {
	permissionCreateSchema,
	permissionUpdateSchema,
} from "./permission-schema";
export type PermissionCreateForm = z.infer<typeof permissionCreateSchema>;
export type PermissionUpdateForm = z.infer<typeof permissionUpdateSchema>;
export type PermissionCreateRequest = {
	userForeignId: string;
	moduleForeignId: string;
	permissionMethodForeignId: string;
	isEnable: boolean;
};
export type PermissionUpdateRequest = {
	userForeignId: string;
	moduleForeignId: string;
	permissionMethodForeignId: string;
	isEnable: boolean;
};
export type PermissionResponse = {
	userForeignId: string;
	isEnable: boolean;
	module: {
		id: string;
		applicationModule: string;
	};
	permissionMethod: {
		id: string;
		method: string;
	};
};
export type Permission = PermissionResponse & { id: string };
