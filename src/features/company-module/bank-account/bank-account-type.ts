import type { z } from "zod";
import type {
	bankAccountCreateSchema,
	bankAccountUpdateSchema,
} from "./bank-account-schema";
export type BankAccountCreateForm = z.infer<typeof bankAccountCreateSchema>;
export type BankAccountUpdateForm = z.infer<typeof bankAccountUpdateSchema>;
export type BankAccountCreateRequest = {
	bank: string;
};
export type BankAccountUpdateRequest = {
	id: string;
	bank: string;
};
export type BankAccountResponse = {
	id: string;
	bank: string;
};
export type BankAccount = BankAccountResponse & {};
export type BankAccountListResponse = {
	bankAccounts: {
		id: string;
		bank: string;
	}[];
};
