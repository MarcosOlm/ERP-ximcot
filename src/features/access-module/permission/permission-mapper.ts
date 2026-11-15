import type {
	Permission,
	PermissionCreateForm,
	PermissionCreateRequest,
	PermissionResponse,
	PermissionUpdateForm,
	PermissionUpdateRequest,
} from "./permission-type";
export const permissionCreateMapper = (
	input: PermissionCreateForm,
): PermissionCreateRequest => ({
	userForeignId: input.userForeignId,
	moduleForeignId: input.moduleForeignId,
	permissionMethodForeignId: input.permissionMethodForeignId,
	isEnable: input.isEnable,
});
export const permissionUpdateMapper = (
	input: PermissionUpdateForm,
	identity: Pick<
		PermissionUpdateRequest,
		"userForeignId" | "moduleForeignId" | "permissionMethodForeignId"
	>,
): PermissionUpdateRequest => ({
	userForeignId: identity.userForeignId,
	moduleForeignId: identity.moduleForeignId,
	permissionMethodForeignId: identity.permissionMethodForeignId,
	isEnable: input.isEnable,
});
export const permissionResponseMapper = (
	input: PermissionResponse,
): Permission => ({
	userForeignId: input.userForeignId,
	isEnable: input.isEnable,
	module: input.module,
	permissionMethod: input.permissionMethod,
	id: [input.userForeignId, input.module.id, input.permissionMethod.id].join(
		":",
	),
});
