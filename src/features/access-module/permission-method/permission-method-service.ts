import { api } from "#/integrations/api/axios";
import {
	permissionMethodCreateMapper,
	permissionMethodResponseMapper,
	permissionMethodUpdateMapper,
} from "./permission-method-mapper";
import type {
	PermissionMethodCreateForm,
	PermissionMethodListResponse,
	PermissionMethodResponse,
	PermissionMethodUpdateForm,
	PermissionMethodUpdateRequest,
} from "./permission-method-type";
export async function createPermissionMethod(
	input: PermissionMethodCreateForm,
) {
	const { data } = await api.post<PermissionMethodResponse>(
		"/permission-methods",
		permissionMethodCreateMapper(input),
	);
	return permissionMethodResponseMapper(data);
}
export async function updatePermissionMethod(
	input: PermissionMethodUpdateForm,
	identity: Pick<PermissionMethodUpdateRequest, "id">,
) {
	const mapped = permissionMethodUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PermissionMethodResponse>(
		`/permission-methods/${encodeURIComponent(id)}`,
		body,
	);
	return permissionMethodResponseMapper(data);
}
export async function listPermissionMethods() {
	const { data } = await api.get<PermissionMethodListResponse>(
		"/permission-methods",
	);
	return data.permissionMethods.map(permissionMethodResponseMapper);
}
export async function getPermissionMethod(id: string) {
	const { data } = await api.get<PermissionMethodResponse>(
		`/permission-methods/${encodeURIComponent(id)}`,
	);
	return permissionMethodResponseMapper(data);
}
