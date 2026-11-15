import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createPermissionMethod,
	getPermissionMethod,
	listPermissionMethods,
	updatePermissionMethod,
} from "./permission-method-service";
import type {
	PermissionMethodUpdateForm,
	PermissionMethodUpdateRequest,
} from "./permission-method-type";
export const permissionMethodsOptions = () =>
	queryOptions({
		queryKey: [
			"access-module",
			"permission-method",
			companyTokenStore.getState().token,
		],
		queryFn: listPermissionMethods,
	});
export const permissionMethodOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"access-module",
			"permission-method",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getPermissionMethod(id),
		enabled: !!id,
	});
export function useCreatePermissionMethod() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPermissionMethod,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
export function useUpdatePermissionMethod() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PermissionMethodUpdateForm;
			identity: Pick<PermissionMethodUpdateRequest, "id">;
		}) => updatePermissionMethod(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
