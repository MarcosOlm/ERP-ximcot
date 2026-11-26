import type { z } from "zod";
import type {
	cashierSessionCreateSchema,
	cashierSessionUpdateSchema,
} from "./cashier-session-schema";
export type CashierSessionCreateForm = z.infer<
	typeof cashierSessionCreateSchema
>;
export type CashierSessionUpdateForm = z.infer<
	typeof cashierSessionUpdateSchema
>;
export type CashierSessionCreateRequest = {
	money: number;
};
export type CashierSessionUpdateRequest = {
	id: string;
	openInstant: string;
	closeInstant: string | null;
	money: number;
};
export type CashierSessionResponse = {
	id: string;
	openInstant: string;
	closeInstant: string | null;
	money: number;
};
export type CashierSession = CashierSessionResponse & {};
export type CashierSessionListItem = CashierSession & {
	user: { id: string; username: string };
};
export type CashierSessionDetail = CashierSessionListItem & {
	payments: { id: string; totalValue: number; invoiceForeignId: string }[];
	cashierTransactions: {
		id: string;
		instant: string;
		value: number;
		transactionType: {
			id: string;
			name: string;
			isIncome: boolean;
			isNegative: boolean;
		};
	}[];
};
export type CashierSessionListResponse = {
	cashierSessions: CashierSessionListItem[];
};
