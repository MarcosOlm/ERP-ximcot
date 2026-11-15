import type { z } from "zod";
import type {
	paymentItemCreateSchema,
	paymentItemUpdateSchema,
} from "./payment-item-schema";
export type PaymentItemCreateForm = z.infer<typeof paymentItemCreateSchema>;
export type PaymentItemUpdateForm = z.infer<typeof paymentItemUpdateSchema>;
export type PaymentItemCreateRequest = {
	paymentForeignId: string;
	paymentMethodForeignId: string;
	paymentDate: string;
	installmentPrice: number;
	isPaid: string;
};
export type PaymentItemUpdateRequest = {
	id: string;
	paymentForeignId: string;
	paymentMethodForeignId: string;
	paymentDate: string;
	installmentPrice: number;
	isPaid: string;
};
export type PaymentItemResponse = {
	id: string;
	paymentForeignId: string;
	paymentMethod: {
		id: string;
		method: string;
	};
	paymentDate: string;
	installmentPrice: number;
	isPaid: string;
};
export type PaymentItem = PaymentItemResponse & {
	paymentMethodForeignId: string;
};
