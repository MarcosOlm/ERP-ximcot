import type { z } from "zod";
import type {
	cashierTransactionCreateSchema,
	cashierTransactionUpdateSchema,
} from "./cashier-transaction-schema";
export type CashierTransactionCreateForm = z.infer<
	typeof cashierTransactionCreateSchema
>;
export type CashierTransactionUpdateForm = z.infer<
	typeof cashierTransactionUpdateSchema
>;
export type CashierTransactionCreateRequest = {
	instant: string;
	value: number;
	transactionMethodForeignId: string;
};
export type CashierTransactionUpdateRequest = {
	id: string;
	instant: string;
	value: number;
	transactionMethodForeignId: string;
};
export type CashierTransactionResponse = {
	id: string;
	instant: string;
	value: number;
	transactionMethodForeignId: string;
};
export type CashierTransaction = CashierTransactionResponse & {};
export type CashierTransactionListResponse = {
	cashierTransactions: {
		id: string;
		instant: string;
		value: number;
		transactionMethodForeignId: string;
	}[];
};
