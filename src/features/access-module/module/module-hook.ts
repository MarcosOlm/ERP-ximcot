import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createModule,
	getModule,
	listModules,
	updateModule,
} from "./module-service";
import type { ModuleUpdateForm, ModuleUpdateRequest } from "./module-type";
export const modulesOptions = () =>
	queryOptions({
		queryKey: ["access-module", "module", companyTokenStore.getState().token],
		queryFn: listModules,
	});
export const moduleOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"access-module",
			"module",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getModule(id),
		enabled: !!id,
	});
export function useCreateModule() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createModule,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
export function useUpdateModule() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: ModuleUpdateForm;
			identity: Pick<ModuleUpdateRequest, "id">;
		}) => updateModule(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["access-module"] });
		},
	});
}
