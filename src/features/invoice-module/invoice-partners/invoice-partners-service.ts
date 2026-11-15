import { api } from "#/integrations/api/axios";
import {
	invoicePartnersCreateMapper,
	invoicePartnersResponseMapper,
	invoicePartnersUpdateMapper,
} from "./invoice-partners-mapper";
import type {
	InvoicePartnersCreateForm,
	InvoicePartnersResponse,
	InvoicePartnersUpdateForm,
	InvoicePartnersUpdateRequest,
} from "./invoice-partners-type";
export async function createInvoicePartners(input: InvoicePartnersCreateForm) {
	const { data } = await api.post<InvoicePartnersResponse>(
		"/invoice-partners",
		invoicePartnersCreateMapper(input),
	);
	return invoicePartnersResponseMapper(data);
}
export async function updateInvoicePartners(
	input: InvoicePartnersUpdateForm,
	identity: Pick<InvoicePartnersUpdateRequest, "id">,
) {
	const mapped = invoicePartnersUpdateMapper(input, identity);
	const { id, ...body } = mapped;
	const { data } = await api.put<InvoicePartnersResponse>(
		`/invoice-partners/${encodeURIComponent(id)}`,
		body,
	);
	return invoicePartnersResponseMapper(data);
}
export async function listInvoicePartners() {
	const { data } = await api.get<{
		invoicePartners: InvoicePartnersResponse[];
	}>("/invoice-partners");
	return data.invoicePartners.map(invoicePartnersResponseMapper);
}
