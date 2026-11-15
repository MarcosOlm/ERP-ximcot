import type { z } from "zod";
import type {
	depositCreateSchema,
	depositUpdateSchema,
} from "./deposit-schema";
export type DepositCreateForm = z.infer<typeof depositCreateSchema>;
export type DepositUpdateForm = z.infer<typeof depositUpdateSchema>;
export type DepositCreateRequest = {
	name: string;
};
export type DepositUpdateRequest = {
	id: string;
	name: string;
};
export type DepositResponse = {
	id: string;
	name: string;
};
export type Deposit = DepositResponse & {};
export type DepositListResponse = {
	deposits: {
		id: string;
		name: string;
	}[];
};
