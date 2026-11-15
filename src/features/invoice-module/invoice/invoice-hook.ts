import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { companyTokenStore } from "#/stores/company-token.store";
import {
	createInvoice,
	getInvoice,
	listInvoices,
	updateInvoice,
} from "./invoice-service";
import type { InvoiceUpdateForm, InvoiceUpdateRequest } from "./invoice-type";
export const invoicesOptions = () =>
	queryOptions({
		queryKey: ["invoice-module", "invoice", companyTokenStore.getState().token],
		queryFn: listInvoices,
	});
export const invoiceOptions = (id: string) =>
	queryOptions({
		queryKey: [
			"invoice-module",
			"invoice",
			companyTokenStore.getState().token,
			id,
		],
		queryFn: () => getInvoice(id),
		enabled: !!id,
	});
export function useCreateInvoice() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createInvoice,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
export function useUpdateInvoice() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: InvoiceUpdateForm;
			identity: Pick<InvoiceUpdateRequest, "id">;
		}) => updateInvoice(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
