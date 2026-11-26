import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
	createInvoiceItem,
	deleteInvoiceItem,
	updateInvoiceItem,
} from "./invoice-item-service";
import type {
	InvoiceItemUpdateForm,
	InvoiceItemUpdateRequest,
} from "./invoice-item-type";
export function useCreateInvoiceItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createInvoiceItem,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
export function useUpdateInvoiceItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: InvoiceItemUpdateForm;
			identity: Pick<InvoiceItemUpdateRequest, "id">;
		}) => updateInvoiceItem(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}

export function useDeleteInvoiceItem() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: deleteInvoiceItem,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
			void client.invalidateQueries({ queryKey: ["cashier-module"] });
		},
	});
}
