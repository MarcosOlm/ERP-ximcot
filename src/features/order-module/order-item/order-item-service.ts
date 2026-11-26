import { api } from "#/integrations/api/axios";
import {
	orderItemCreateMapper,
	orderItemResponseMapper,
	orderItemUpdateMapper,
} from "./order-item-mapper";
import type {
	OrderItemCreateForm,
	OrderItemResponse,
	OrderItemUpdateForm,
	OrderItemUpdateRequest,
} from "./order-item-type";
export async function createOrderItem(input: OrderItemCreateForm) {
	const { data } = await api.post<OrderItemResponse>(
		"/order-items",
		orderItemCreateMapper(input),
	);
	return orderItemResponseMapper(data);
}
export async function updateOrderItem(
	input: OrderItemUpdateForm,
	identity: Pick<OrderItemUpdateRequest, "id">,
) {
	const mapped = orderItemUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<OrderItemResponse>(
		`/order-items/${encodeURIComponent(id)}`,
		body,
	);
	return orderItemResponseMapper(data);
}

export async function deleteOrderItem(id: string): Promise<void> {
	await api.delete(`/order-items/${encodeURIComponent(id)}`);
}
