import { api } from "#/integrations/api/axios";
import {
	paymentMethodCreateMapper,
	paymentMethodResponseMapper,
	paymentMethodUpdateMapper,
} from "./payment-method-mapper";
import type {
	PaymentMethodCreateForm,
	PaymentMethodListResponse,
	PaymentMethodResponse,
	PaymentMethodUpdateForm,
	PaymentMethodUpdateRequest,
} from "./payment-method-type";
export async function createPaymentMethod(input: PaymentMethodCreateForm) {
	const { data } = await api.post<PaymentMethodResponse>(
		"/payment-methods",
		paymentMethodCreateMapper(input),
	);
	return paymentMethodResponseMapper(data);
}
export async function updatePaymentMethod(
	input: PaymentMethodUpdateForm,
	identity: Pick<PaymentMethodUpdateRequest, "id">,
) {
	const mapped = paymentMethodUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PaymentMethodResponse>(
		`/payment-methods/${encodeURIComponent(id)}`,
		body,
	);
	return paymentMethodResponseMapper(data);
}
export async function listPaymentMethods() {
	const { data } = await api.get<PaymentMethodListResponse>("/payment-methods");
	return data.paymentMethods.map(paymentMethodResponseMapper);
}
export async function getPaymentMethod(id: string) {
	const { data } = await api.get<PaymentMethodResponse>(
		`/payment-methods/${encodeURIComponent(id)}`,
	);
	return paymentMethodResponseMapper(data);
}
