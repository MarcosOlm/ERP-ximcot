import type { z } from "zod";
import type {
	transactionMethodCreateSchema,
	transactionMethodUpdateSchema,
} from "./transaction-method-schema";
export type TransactionMethodCreateForm = z.infer<
	typeof transactionMethodCreateSchema
>;
export type TransactionMethodUpdateForm = z.infer<
	typeof transactionMethodUpdateSchema
>;
export type TransactionMethodCreateRequest = {
	name: string;
	isIncome: boolean;
	isNegative: boolean;
};
export type TransactionMethodUpdateRequest = {
	id: string;
	name: string;
	isIncome: boolean;
	isNegative: boolean;
};
export type TransactionMethodResponse = {
	id: string;
	name: string;
	isIncome: boolean;
	isNegative: boolean;
};
export type TransactionMethod = TransactionMethodResponse & {};
export type TransactionMethodListResponse = {
	transactionMethods: {
		id: string;
		name: string;
		isIncome: boolean;
		isNegative: boolean;
	}[];
};
