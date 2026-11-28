import { api } from "#/integrations/api/axios";
import type { PaymentFilters } from "#/lib/list-query";
import { fetchList } from "#/lib/list-service";
import {
	paymentCreateMapper,
	paymentResponseMapper,
	paymentUpdateMapper,
} from "./payment-mapper";
import type {
	PaymentCreateForm,
	PaymentListResponse,
	PaymentResponse,
	PaymentUpdateForm,
	PaymentUpdateRequest,
} from "./payment-type";
export async function createPayment(input: PaymentCreateForm) {
	const { data } = await api.post<PaymentResponse>(
		"/payments",
		paymentCreateMapper(input),
	);
	return paymentResponseMapper(data);
}
export async function updatePayment(
	input: PaymentUpdateForm,
	identity: Pick<PaymentUpdateRequest, "id">,
) {
	const mapped = paymentUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<PaymentResponse>(
		`/payments/${encodeURIComponent(id)}`,
		body,
	);
	return paymentResponseMapper(data);
}
export async function listPayments(filters: PaymentFilters = {}) {
	const items = await fetchList<PaymentListResponse["payments"][number]>(
		"/payments",
		"payments",
		filters,
	);
	return items.map(paymentResponseMapper);
}
export async function getPayment(id: string) {
	const { data } = await api.get<PaymentResponse>(
		`/payments/${encodeURIComponent(id)}`,
	);
	return paymentResponseMapper(data);
}
