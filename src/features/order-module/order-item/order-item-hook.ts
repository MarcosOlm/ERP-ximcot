import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
	createOrderItem,
	deleteOrderItem,
	updateOrderItem,
} from "./order-item-service";
import type {
	OrderItemUpdateForm,
	OrderItemUpdateRequest,
} from "./order-item-type";
export function useCreateOrderItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createOrderItem,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}
export function useUpdateOrderItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: OrderItemUpdateForm;
			identity: Pick<OrderItemUpdateRequest, "id">;
		}) => updateOrderItem(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}

export function useDeleteOrderItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: deleteOrderItem,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}
