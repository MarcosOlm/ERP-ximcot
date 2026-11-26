import { api } from "#/integrations/api/axios";
import {
	invoiceItemCreateMapper,
	invoiceItemResponseMapper,
	invoiceItemUpdateMapper,
} from "./invoice-item-mapper";
import type {
	InvoiceItemCreateForm,
	InvoiceItemResponse,
	InvoiceItemUpdateForm,
	InvoiceItemUpdateRequest,
} from "./invoice-item-type";
export async function createInvoiceItem(input: InvoiceItemCreateForm) {
	const { data } = await api.post<InvoiceItemResponse>(
		"/invoice-items",
		invoiceItemCreateMapper(input),
	);
	return invoiceItemResponseMapper(data);
}
export async function updateInvoiceItem(
	input: InvoiceItemUpdateForm,
	identity: Pick<InvoiceItemUpdateRequest, "id">,
) {
	const mapped = invoiceItemUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<InvoiceItemResponse>(
		`/invoice-items/${encodeURIComponent(id)}`,
		body,
	);
	return invoiceItemResponseMapper(data);
}

export async function deleteInvoiceItem(id: string): Promise<void> {
	await api.delete(`/invoice-items/${encodeURIComponent(id)}`);
}
