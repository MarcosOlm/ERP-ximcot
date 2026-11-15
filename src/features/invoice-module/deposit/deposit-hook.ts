import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createDeposit,
	getDeposit,
	listDeposits,
	updateDeposit,
} from "./deposit-service";
import type { DepositUpdateForm, DepositUpdateRequest } from "./deposit-type";
export const depositsOptions = () =>
	queryOptions({
		queryKey: ["invoice-module", "deposit", companyTokenStore.getState().token],
		queryFn: listDeposits,
	});
export const depositOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"invoice-module",
			"deposit",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getDeposit(id),
		enabled: !!id,
	});
export function useCreateDeposit() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createDeposit,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
export function useUpdateDeposit() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: DepositUpdateForm;
			identity: Pick<DepositUpdateRequest, "id">;
		}) => updateDeposit(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
