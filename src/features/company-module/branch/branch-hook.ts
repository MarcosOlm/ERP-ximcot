import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createBranch,
	getBranch,
	listBranchs,
	updateBranch,
} from "./branch-service";
import type { BranchUpdateForm, BranchUpdateRequest } from "./branch-type";
export const branchsOptions = () =>
	queryOptions({
		queryKey: ["company-module", "branch", companyTokenStore.getState().token],
		queryFn: listBranchs,
	});
export const branchOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"company-module",
			"branch",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getBranch(id),
		enabled: !!id,
	});
export function useCreateBranch() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createBranch,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
export function useUpdateBranch() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: BranchUpdateForm;
			identity: Pick<BranchUpdateRequest, "id">;
		}) => updateBranch(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
