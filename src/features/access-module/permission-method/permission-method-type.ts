import type { z } from "zod";
import type {
	permissionMethodCreateSchema,
	permissionMethodUpdateSchema,
} from "./permission-method-schema";
export type PermissionMethodCreateForm = z.infer<
	typeof permissionMethodCreateSchema
>;
export type PermissionMethodUpdateForm = z.infer<
	typeof permissionMethodUpdateSchema
>;
export type PermissionMethodCreateRequest = {
	method: string;
};
export type PermissionMethodUpdateRequest = {
	id: string;
	method: string;
};
export type PermissionMethodResponse = {
	id: string;
	method: string;
};
export type PermissionMethod = PermissionMethodResponse & {};
export type PermissionMethodListResponse = {
	permissionMethods: { id: string; method: string }[];
};
