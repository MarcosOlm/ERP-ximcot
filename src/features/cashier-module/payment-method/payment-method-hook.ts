import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createPaymentMethod,
	getPaymentMethod,
	listPaymentMethods,
	updatePaymentMethod,
} from "./payment-method-service";
import type {
	PaymentMethodUpdateForm,
	PaymentMethodUpdateRequest,
} from "./payment-method-type";
export const paymentMethodsOptions = () =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"payment-method",
			companyTokenStore.getState().token,
		],
		queryFn: listPaymentMethods,
	});
export const paymentMethodOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"cashier-module",
			"payment-method",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getPaymentMethod(id),
		enabled: !!id,
	});
export function useCreatePaymentMethod() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPaymentMethod,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
export function useUpdatePaymentMethod() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PaymentMethodUpdateForm;
			identity: Pick<PaymentMethodUpdateRequest, "id">;
		}) => updatePaymentMethod(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
