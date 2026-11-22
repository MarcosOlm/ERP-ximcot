import type { z } from "zod";
import type {
	paymentCreateSchema,
	paymentUpdateSchema,
} from "./payment-schema";
export type PaymentCreateForm = z.infer<typeof paymentCreateSchema>;
export type PaymentUpdateForm = z.infer<typeof paymentUpdateSchema>;
export type PaymentCreateRequest = {
	totalValue: number;
	bankAccountForeignId: string;
	cashierSessionForeignId: string | null;
	invoiceForeignId: string;
};
export type PaymentUpdateRequest = {
	id: string;
	totalValue: number;
	bankAccountForeignId: string;
	cashierSessionForeignId: string | null;
	invoiceForeignId: string;
};
export type PaymentResponse = {
	id: string;
	bankAccountForeignId: string;
	totalValue: number;
	cashierSessionForeignId: string | null;
	invoiceForeignId: string;
	paymentItems: {
		id: string;
		paymentMethodForeignId: string;
		paymentDate: string;
		installmentPrice: number;
		isPaid: string;
	}[];
};
export type Payment = PaymentResponse & {};
export type PaymentListResponse = {
	payments: {
		id: string;
		bankAccountForeignId: string;
		totalValue: number;
		cashierSessionForeignId: string | null;
		invoiceForeignId: string;

		paymentItems: {
			id: string;
			paymentMethodForeignId: string;
			paymentDate: string;
			installmentPrice: number;
			isPaid: string;
		}[];
	}[];
};
