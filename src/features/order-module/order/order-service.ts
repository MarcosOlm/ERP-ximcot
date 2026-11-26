import { api } from "#/integrations/api/axios";
import {
	orderCreateMapper,
	orderResponseMapper,
	orderUpdateMapper,
} from "./order-mapper";
import type {
	OrderCreateForm,
	OrderListResponse,
	OrderResponse,
	OrderUpdateForm,
	OrderUpdateRequest,
} from "./order-type";
export async function createOrder(input: OrderCreateForm) {
	const { data } = await api.post<OrderResponse>(
		"/orders",
		orderCreateMapper(input),
	);
	return orderResponseMapper(data);
}
export async function updateOrder(
	input: OrderUpdateForm,
	identity: Pick<OrderUpdateRequest, "id">,
) {
	const mapped = orderUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<OrderResponse>(
		`/orders/${encodeURIComponent(id)}`,
		body,
	);
	return orderResponseMapper(data);
}
export async function listOrders() {
	const { data } = await api.get<OrderListResponse>("/orders");
	return data.orders.map(orderResponseMapper);
}
export async function listOrdersWithoutInvoice() {
	const { data } = await api.get<OrderListResponse>("/orders/without-invoice");
	return data.orders.map(orderResponseMapper);
}
export async function getOrder(id: string) {
	const { data } = await api.get<OrderResponse>(
		`/orders/${encodeURIComponent(id)}`,
	);
	return orderResponseMapper(data);
}
