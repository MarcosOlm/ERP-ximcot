import type {
	InvoiceItem,
	InvoiceItemCreateForm,
	InvoiceItemCreateRequest,
	InvoiceItemResponse,
	InvoiceItemUpdateForm,
	InvoiceItemUpdateRequest,
} from "./invoice-item-type";
export const invoiceItemCreateMapper = (
	input: InvoiceItemCreateForm,
): InvoiceItemCreateRequest => ({
	invoiceForeignId: input.invoiceForeignId,
	quantity: input.quantity,
	unitPrice: input.unitPrice,
	icms: input.icms,
	ipi: input.ipi,
	depositForeignId: input.depositForeignId,
	productForeignId: input.productForeignId,
});
export const invoiceItemUpdateMapper = (
	input: InvoiceItemUpdateForm,
	identity: Pick<InvoiceItemUpdateRequest, "id">,
): InvoiceItemUpdateRequest => ({
	id: identity.id,
	invoiceForeignId: input.invoiceForeignId,
	quantity: input.quantity,
	unitPrice: input.unitPrice,
	icms: input.icms,
	ipi: input.ipi,
	depositForeignId: input.depositForeignId,
	productForeignId: input.productForeignId,
});
export const invoiceItemResponseMapper = (
	input: InvoiceItemResponse,
): InvoiceItem => ({
	id: input.id,
	invoiceForeignId: input.invoiceForeignId,
	quantity: input.quantity,
	unitPrice: input.unitPrice,
	icms: input.icms,
	ipi: input.ipi,
	deposit: input.deposit,
	product: input.product,

	depositForeignId: input.deposit?.id,
	productForeignId: input.product?.id,
});
