import type {
	TransactionMethod,
	TransactionMethodCreateForm,
	TransactionMethodCreateRequest,
	TransactionMethodResponse,
	TransactionMethodUpdateForm,
	TransactionMethodUpdateRequest,
} from "./transaction-method-type";
export const transactionMethodCreateMapper = (
	input: TransactionMethodCreateForm,
): TransactionMethodCreateRequest => ({
	name: input.name,
	isIncome: input.isIncome,
	isNegative: input.isNegative,
});
export const transactionMethodUpdateMapper = (
	input: TransactionMethodUpdateForm,
	identity: Pick<TransactionMethodUpdateRequest, "id">,
): TransactionMethodUpdateRequest => ({
	id: identity.id,
	name: input.name,
	isIncome: input.isIncome,
	isNegative: input.isNegative,
});
export const transactionMethodResponseMapper = (
	input: TransactionMethodResponse,
): TransactionMethod => ({
	id: input.id,
	name: input.name,
	isIncome: input.isIncome,
	isNegative: input.isNegative,
});
