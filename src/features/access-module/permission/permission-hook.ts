import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createPermission, updatePermission } from "./permission-service";
import type {
	PermissionUpdateForm,
	PermissionUpdateRequest,
} from "./permission-type";
export function useCreatePermission() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPermission,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
export function useUpdatePermission() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PermissionUpdateForm;
			identity: Pick<
				PermissionUpdateRequest,
				"userForeignId" | "moduleForeignId" | "permissionMethodForeignId"
			>;
		}) => updatePermission(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
