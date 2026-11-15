import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createPaymentItem, updatePaymentItem } from "./payment-item-service";
import type {
	PaymentItemUpdateForm,
	PaymentItemUpdateRequest,
} from "./payment-item-type";
export function useCreatePaymentItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createPaymentItem,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
export function useUpdatePaymentItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: PaymentItemUpdateForm;
			identity: Pick<PaymentItemUpdateRequest, "id">;
		}) => updatePaymentItem(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
