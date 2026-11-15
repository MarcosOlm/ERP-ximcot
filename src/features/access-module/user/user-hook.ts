import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import { createUser, getUser, listUsers, updateUser } from "./user-service";
import type { UserUpdateForm, UserUpdateRequest } from "./user-type";
export const usersOptions = () =>
	queryOptions({
		queryKey: ["access-module", "user", companyTokenStore.getState().token],
		queryFn: listUsers,
	});
export const userOptions = (id: string) =>
	queryOptions({
		queryKey: ["access-module", "user", companyTokenStore.getState().token, id],
		queryFn: () => getUser(id),
		enabled: !!id,
	});
export function useCreateUser() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createUser,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
export function useUpdateUser() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: UserUpdateForm;
			identity: Pick<UserUpdateRequest, "id">;
		}) => updateUser(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
