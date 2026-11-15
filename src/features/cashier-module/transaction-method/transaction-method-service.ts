import { api } from "#/integrations/api/axios";
import {
	transactionMethodCreateMapper,
	transactionMethodResponseMapper,
	transactionMethodUpdateMapper,
} from "./transaction-method-mapper";
import type {
	TransactionMethodCreateForm,
	TransactionMethodListResponse,
	TransactionMethodResponse,
	TransactionMethodUpdateForm,
	TransactionMethodUpdateRequest,
} from "./transaction-method-type";
export async function createTransactionMethod(
	input: TransactionMethodCreateForm,
) {
	const { data } = await api.post<TransactionMethodResponse>(
		"/transaction-methods",
		transactionMethodCreateMapper(input),
	);
	return transactionMethodResponseMapper(data);
}
export async function updateTransactionMethod(
	input: TransactionMethodUpdateForm,
	identity: Pick<TransactionMethodUpdateRequest, "id">,
) {
	const mapped = transactionMethodUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<TransactionMethodResponse>(
		`/transaction-methods/${encodeURIComponent(id)}`,
		body,
	);
	return transactionMethodResponseMapper(data);
}
export async function listTransactionMethods() {
	const { data } = await api.get<TransactionMethodListResponse>(
		"/transaction-methods",
	);
	return data.transactionMethods.map(transactionMethodResponseMapper);
}
export async function getTransactionMethod(id: string) {
	const { data } = await api.get<TransactionMethodResponse>(
		`/transaction-methods/${encodeURIComponent(id)}`,
	);
	return transactionMethodResponseMapper(data);
}
