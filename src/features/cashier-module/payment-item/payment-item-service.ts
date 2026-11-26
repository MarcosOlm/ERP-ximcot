import { api } from "#/integrations/api/axios";
import {
	paymentItemCreateMapper,
	paymentItemResponseMapper,
	paymentItemUpdateMapper,
} from "./payment-item-mapper";
import type {
	PaymentItemCreateForm,
	PaymentItemResponse,
	PaymentItemUpdateForm,
	PaymentItemUpdateRequest,
} from "./payment-item-type";
export async function createPaymentItem(input: PaymentItemCreateForm) {
	const { data } = await api.post<PaymentItemResponse>(
		"/payment-items",
		paymentItemCreateMapper(input),
	);
	return paymentItemResponseMapper(data);
}
export async function updatePaymentItem(
	input: PaymentItemUpdateForm,
	identity: Pick<PaymentItemUpdateRequest, "id">,
) {
	const mapped = paymentItemUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PaymentItemResponse>(
		`/payment-items/${encodeURIComponent(id)}`,
		body,
	);
	return paymentItemResponseMapper(data);
}

export async function deletePaymentItem(id: string): Promise<void> {
	await api.delete(`/payment-items/${encodeURIComponent(id)}`);
}
