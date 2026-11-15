import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createTransactionMethod,
	getTransactionMethod,
	listTransactionMethods,
	updateTransactionMethod,
} from "./transaction-method-service";
import type {
	TransactionMethodUpdateForm,
	TransactionMethodUpdateRequest,
} from "./transaction-method-type";
export const transactionMethodsOptions = () =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"transaction-method",
			companyTokenStore.getState().token,
		],
		queryFn: listTransactionMethods,
	});
export const transactionMethodOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"transaction-method",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getTransactionMethod(id),
		enabled: !!id,
	});
export function useCreateTransactionMethod() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createTransactionMethod,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
export function useUpdateTransactionMethod() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: TransactionMethodUpdateForm;
			identity: Pick<TransactionMethodUpdateRequest, "id">;
		}) => updateTransactionMethod(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
