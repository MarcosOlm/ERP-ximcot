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
export type CashierSessionListResponse = {
	cashierSessions: {
		id: string;
		openInstant: string;
		closeInstant: string | null;
		money: number;
	}[];
};
