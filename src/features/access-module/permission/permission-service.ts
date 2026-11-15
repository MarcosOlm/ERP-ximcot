import { api } from "#/integrations/api/axios";
import {
	permissionCreateMapper,
	permissionResponseMapper,
	permissionUpdateMapper,
} from "./permission-mapper";
import type {
	PermissionCreateForm,
	PermissionResponse,
	PermissionUpdateForm,
	PermissionUpdateRequest,
} from "./permission-type";
export async function createPermission(input: PermissionCreateForm) {
	const { data } = await api.post<PermissionResponse>(
		"/permissions",
		permissionCreateMapper(input),
	);
	return permissionResponseMapper(data);
}
export async function updatePermission(
	input: PermissionUpdateForm,
	identity: Pick<
		PermissionUpdateRequest,
		"userForeignId" | "moduleForeignId" | "permissionMethodForeignId"
	>,
) {
	const mapped = permissionUpdateMapper(input, identity);
	const { userForeignId, moduleForeignId, permissionMethodForeignId, ...body } =
		mapped;
	const { data } = await api.put<PermissionResponse>(
		`/permissions/${encodeURIComponent(userForeignId)}/${encodeURIComponent(moduleForeignId)}/${encodeURIComponent(permissionMethodForeignId)}`,
		body,
	);
	return permissionResponseMapper(data);
}
