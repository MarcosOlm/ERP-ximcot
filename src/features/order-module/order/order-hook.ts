import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import type { OrderFilters } from "#/lib/list-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createOrder,
	getOrder,
	listOrders,
	listOrdersWithoutInvoice,
	updateOrder,
} from "./order-service";
import type { OrderUpdateForm, OrderUpdateRequest } from "./order-type";
export const ordersOptions = (filters: OrderFilters = {}) =>
	queryOptions({
		queryKey: [
			"order-module",
			"order",
			companyTokenStore.getState().token,
			filters,
		],
		queryFn: () => listOrders(filters),
	});
export const ordersWithoutInvoiceOptions = () =>
	queryOptions({
		queryKey: [
			"order-module",
			"order-without-invoice",
			companyTokenStore.getState().token,
		],
		queryFn: listOrdersWithoutInvoice,
	});
export const orderOptions = (id: string) =>
	queryOptions({
		queryKey: ["order-module", "order", companyTokenStore.getState().token, id],
		queryFn: () => getOrder(id),
		enabled: !!id,
	});
export function useCreateOrder() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createOrder,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}
export function useUpdateOrder() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: OrderUpdateForm;
			identity: Pick<OrderUpdateRequest, "id">;
		}) => updateOrder(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["order-module"] });
		},
	});
}
