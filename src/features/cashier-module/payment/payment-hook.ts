import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import type { PaymentFilters } from "#/lib/list-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createPayment,
	getPayment,
	listPayments,
	updatePayment,
} from "./payment-service";
import type { PaymentUpdateForm, PaymentUpdateRequest } from "./payment-type";
export const paymentsOptions = (filters: PaymentFilters = {}) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"payment",
			companyTokenStore.getState().token,
			filters,
		],
		queryFn: () => listPayments(filters),
	});
export const paymentOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"payment",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getPayment(id),
		enabled: !!id,
	});
export function useCreatePayment() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPayment,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
export function useUpdatePayment() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PaymentUpdateForm;
			identity: Pick<PaymentUpdateRequest, "id">;
		}) => updatePayment(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
