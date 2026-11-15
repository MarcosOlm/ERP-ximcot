import {
	queryOptions,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";

import { companyTokenStore } from "#/stores/company-token.store";
import {
	listInvoicePartners,
	createInvoicePartners,
	updateInvoicePartners,
} from "./invoice-partners-service";
import type {
	InvoicePartnersUpdateForm,
	InvoicePartnersUpdateRequest,
} from "./invoice-partners-type";
export function useCreateInvoicePartners() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: createInvoicePartners,
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
export function useUpdateInvoicePartners() {
	const client = useQueryClient();
	return useMutation({
		mutationFn: ({
			input,
			identity,
		}: {
			input: InvoicePartnersUpdateForm;
			identity: Pick<InvoicePartnersUpdateRequest, "id">;
		}) => updateInvoicePartners(input, identity),
		onSuccess: () => {
			void client.invalidateQueries({ queryKey: ["invoice-module"] });
		},
	});
}
export const invoicePartnersOptions = () =>
	queryOptions({
		queryKey: [
			"invoice-module",
			"invoice-partners",
			companyTokenStore.getState().token,
		],
		queryFn: listInvoicePartners,
	});
