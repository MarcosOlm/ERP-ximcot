import { api } from "#/integrations/api/axios";
import {
	cashierTransactionCreateMapper,
	cashierTransactionResponseMapper,
	cashierTransactionUpdateMapper,
} from "./cashier-transaction-mapper";
import type {
	CashierTransactionCreateForm,
	CashierTransactionListResponse,
	CashierTransactionResponse,
	CashierTransactionUpdateForm,
	CashierTransactionUpdateRequest,
} from "./cashier-transaction-type";
export async function createCashierTransaction(
	input: CashierTransactionCreateForm,
) {
	const { data } = await api.post<CashierTransactionResponse>(
		"/cashier-transactions",
		cashierTransactionCreateMapper(input),
	);
	return cashierTransactionResponseMapper(data);
}
export async function updateCashierTransaction(
	input: CashierTransactionUpdateForm,
	identity: Pick<CashierTransactionUpdateRequest, "id">,
) {
	const mapped = cashierTransactionUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<CashierTransactionResponse>(
		`/cashier-transactions/${encodeURIComponent(id)}`,
		body,
	);
	return cashierTransactionResponseMapper(data);
}
export async function listCashierTransactions() {
	const { data } = await api.get<CashierTransactionListResponse>(
		"/cashier-transactions",
	);
	return data.cashierTransactions.map(cashierTransactionResponseMapper);
}
export async function getCashierTransaction(id: string) {
	const { data } = await api.get<CashierTransactionResponse>(
		`/cashier-transactions/${encodeURIComponent(id)}`,
	);
	return cashierTransactionResponseMapper(data);
}
