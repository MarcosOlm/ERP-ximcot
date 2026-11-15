import type { z } from "zod";
import type {
	paymentMethodCreateSchema,
	paymentMethodUpdateSchema,
} from "./payment-method-schema";
export type PaymentMethodCreateForm = z.infer<typeof paymentMethodCreateSchema>;
export type PaymentMethodUpdateForm = z.infer<typeof paymentMethodUpdateSchema>;
export type PaymentMethodCreateRequest = {
	method: string;
};
export type PaymentMethodUpdateRequest = {
	id: string;
	method: string;
};
export type PaymentMethodResponse = {
	id: string;
	method: string;
};
export type PaymentMethod = PaymentMethodResponse & {};
export type PaymentMethodListResponse = {
	paymentMethods: {
		id: string;
		method: string;
	}[];
};
