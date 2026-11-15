import type {
	PermissionMethod,
	PermissionMethodCreateForm,
	PermissionMethodCreateRequest,
	PermissionMethodResponse,
	PermissionMethodUpdateForm,
	PermissionMethodUpdateRequest,
} from "./permission-method-type";
export const permissionMethodCreateMapper = (
	input: PermissionMethodCreateForm,
): PermissionMethodCreateRequest => ({
	method: input.method,
});
export const permissionMethodUpdateMapper = (
	input: PermissionMethodUpdateForm,
	identity: Pick<PermissionMethodUpdateRequest, "id">,
): PermissionMethodUpdateRequest => ({
	id: identity.id,
	method: input.method,
});
export const permissionMethodResponseMapper = (
	input: PermissionMethodResponse,
): PermissionMethod => ({
	id: input.id,
	method: input.method,
});
