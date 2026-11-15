import type {
	BankAccount,
	BankAccountCreateForm,
	BankAccountCreateRequest,
	BankAccountResponse,
	BankAccountUpdateForm,
	BankAccountUpdateRequest,
} from "./bank-account-type";
export const bankAccountCreateMapper = (
	input: BankAccountCreateForm,
): BankAccountCreateRequest => ({
	bank: input.bank,
});
export const bankAccountUpdateMapper = (
	input: BankAccountUpdateForm,
	identity: Pick<BankAccountUpdateRequest, "id">,
): BankAccountUpdateRequest => ({
	id: identity.id,
	bank: input.bank,
});
export const bankAccountResponseMapper = (
	input: BankAccountResponse,
): BankAccount => ({
	id: input.id,
	bank: input.bank,
});
