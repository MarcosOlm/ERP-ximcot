import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createCashierTransaction,
	getCashierTransaction,
	listCashierTransactions,
	updateCashierTransaction,
} from "./cashier-transaction-service";
import type {
	CashierTransactionUpdateForm,
	CashierTransactionUpdateRequest,
} from "./cashier-transaction-type";
export const cashierTransactionsOptions = () =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"cashier-transaction",
			companyTokenStore.getState().token,
		],
		queryFn: listCashierTransactions,
	});
export const cashierTransactionOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"cashier-transaction",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getCashierTransaction(id),
		enabled: !!id,
	});
export function useCreateCashierTransaction() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createCashierTransaction,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
export function useUpdateCashierTransaction() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: CashierTransactionUpdateForm;
			identity: Pick<CashierTransactionUpdateRequest, "id">;
		}) => updateCashierTransaction(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
