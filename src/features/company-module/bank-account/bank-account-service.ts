import { api } from "#/integrations/api/axios";
import {
	bankAccountCreateMapper,
	bankAccountResponseMapper,
	bankAccountUpdateMapper,
} from "./bank-account-mapper";
import type {
	BankAccountCreateForm,
	BankAccountListResponse,
	BankAccountResponse,
	BankAccountUpdateForm,
	BankAccountUpdateRequest,
} from "./bank-account-type";
export async function createBankAccount(input: BankAccountCreateForm) {
	const { data } = await api.post<BankAccountResponse>(
		"/bank-accounts",
		bankAccountCreateMapper(input),
	);
	return bankAccountResponseMapper(data);
}
export async function updateBankAccount(
	input: BankAccountUpdateForm,
	identity: Pick<BankAccountUpdateRequest, "id">,
) {
	const mapped = bankAccountUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<BankAccountResponse>(
		`/bank-accounts/${encodeURIComponent(id)}`,
		body,
	);
	return bankAccountResponseMapper(data);
}
export async function listBankAccounts() {
	const { data } = await api.get<BankAccountListResponse>("/bank-accounts");
	return data.bankAccounts.map(bankAccountResponseMapper);
}
export async function getBankAccount(id: string) {
	const { data } = await api.get<BankAccountResponse>(
		`/bank-accounts/${encodeURIComponent(id)}`,
	);
	return bankAccountResponseMapper(data);
}
