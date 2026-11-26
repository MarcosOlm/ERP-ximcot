import { api } from "#/integrations/api/axios";
import {
	invoiceCreateMapper,
	invoiceResponseMapper,
	invoiceUpdateMapper,
} from "./invoice-mapper";
import type {
	InvoiceCreateForm,
	InvoiceListResponse,
	InvoiceResponse,
	InvoiceUpdateForm,
	InvoiceUpdateRequest,
} from "./invoice-type";
export async function createInvoice(input: InvoiceCreateForm) {
	const { data } = await api.post<InvoiceResponse>(
		"/invoices",
		invoiceCreateMapper(input),
	);
	return invoiceResponseMapper(data);
}
export async function updateInvoice(
	input: InvoiceUpdateForm,
	identity: Pick<InvoiceUpdateRequest, "id">,
) {
	const mapped = invoiceUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<InvoiceResponse>(
		`/invoices/${encodeURIComponent(id)}`,
		body,
	);
	return invoiceResponseMapper(data);
}
export async function listInvoices() {
	const { data } = await api.get<InvoiceListResponse>("/invoices");
	return data.invoices.map(invoiceResponseMapper);
}
export async function getInvoice(id: string) {
	const { data } = await api.get<InvoiceResponse>(
		`/invoices/${encodeURIComponent(id)}`,
	);
	return invoiceResponseMapper(data);
}

export async function createInvoiceByOrder(input: {
	freight_type: string;
	transporterForeignId: string;
	orderForeignId: string;
}) {
	const { data } = await api.post<InvoiceResponse>("/invoices/by-order", input);
	return invoiceResponseMapper(data);
}
