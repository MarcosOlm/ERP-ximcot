import type {
	InvoicePartners,
	InvoicePartnersCreateForm,
	InvoicePartnersCreateRequest,
	InvoicePartnersResponse,
	InvoicePartnersUpdateForm,
	InvoicePartnersUpdateRequest,
} from "./invoice-partners-type";
export const invoicePartnersCreateMapper = (
	input: InvoicePartnersCreateForm,
): InvoicePartnersCreateRequest => ({
	inoviceForeignId: input.inoviceForeignId,
	partnerForeignId: input.partnerForeignId,
});
export const invoicePartnersUpdateMapper = (
	input: InvoicePartnersUpdateForm,
	identity: Pick<InvoicePartnersUpdateRequest, "id">,
): InvoicePartnersUpdateRequest => ({
	id: identity.id,
	inoviceForeignId: input.inoviceForeignId,
	partnerForeignId: input.partnerForeignId,
});
export const invoicePartnersResponseMapper = (
	input: InvoicePartnersResponse,
): InvoicePartners => ({
	id: input.id,
	invoiceForeignId: input.invoiceForeignId,
	partner: input.partner,

	partnerForeignId: input.partner?.id,
});
