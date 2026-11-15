import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createBankAccount,
	getBankAccount,
	listBankAccounts,
	updateBankAccount,
} from "./bank-account-service";
import type {
	BankAccountUpdateForm,
	BankAccountUpdateRequest,
} from "./bank-account-type";
export const bankAccountsOptions = () =>
	queryOptions({
		queryKey: [
			"company-module",
			"bank-account",
			companyTokenStore.getState().token,
		],
		queryFn: listBankAccounts,
	});
export const bankAccountOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"company-module",
			"bank-account",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getBankAccount(id),
		enabled: !!id,
	});
export function useCreateBankAccount() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createBankAccount,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
export function useUpdateBankAccount() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: BankAccountUpdateForm;
			identity: Pick<BankAccountUpdateRequest, "id">;
		}) => updateBankAccount(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["company-module"] });
		},
	});
}
