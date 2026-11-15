import type {
	CashierTransaction,
	CashierTransactionCreateForm,
	CashierTransactionCreateRequest,
	CashierTransactionResponse,
	CashierTransactionUpdateForm,
	CashierTransactionUpdateRequest,
} from "./cashier-transaction-type";
export const cashierTransactionCreateMapper = (
	input: CashierTransactionCreateForm,
): CashierTransactionCreateRequest => ({
	instant: input.instant,
	value: input.value,
	transactionMethodForeignId: input.transactionMethodForeignId,
});
export const cashierTransactionUpdateMapper = (
	input: CashierTransactionUpdateForm,
	identity: Pick<CashierTransactionUpdateRequest, "id">,
): CashierTransactionUpdateRequest => ({
	id: identity.id,
	instant: input.instant,
	value: input.value,
	transactionMethodForeignId: input.transactionMethodForeignId,
});
export const cashierTransactionResponseMapper = (
	input: CashierTransactionResponse,
): CashierTransaction => ({
	id: input.id,
	instant: input.instant,
	value: input.value,
	transactionMethodForeignId: input.transactionMethodForeignId,
});
