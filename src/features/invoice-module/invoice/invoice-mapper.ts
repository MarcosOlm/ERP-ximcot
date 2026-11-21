import type {
	Invoice,
	InvoiceCreateForm,
	InvoiceCreateRequest,
	InvoiceResponse,
	InvoiceUpdateForm,
	InvoiceUpdateRequest,
} from "./invoice-type";
export const invoiceCreateMapper = (
	input: InvoiceCreateForm,
): InvoiceCreateRequest => ({
	invoiceNumber: input.invoiceNumber,
	freight_type: input.freight_type,
	operationForeignId: input.operationForeignId,
	partnerForeignId: input.partnerForeignId,
	transporterForeignId: input.transporterForeignId,
	branchForeignId: input.branchForeignId,
	orderForeignId: input.orderForeignId || null,
	paymentForeignId: input.paymentForeignId || null,
});
export const invoiceUpdateMapper = (
	input: InvoiceUpdateForm,
	identity: Pick<InvoiceUpdateRequest, "id">,
): InvoiceUpdateRequest => ({
	id: identity.id,
	invoiceNumber: input.invoiceNumber,
	freight_type: input.freight_type,
	operationForeignId: input.operationForeignId,
	partnerForeignId: input.partnerForeignId,
	transporterForeignId: input.transporterForeignId,
	branchForeignId: input.branchForeignId,
	orderForeignId: input.orderForeignId || null,
	paymentForeignId: input.paymentForeignId || null,
});
export const invoiceResponseMapper = (input: InvoiceResponse): Invoice => ({
	id: input.id,
	invoiceNumber: input.invoiceNumber,
	freight_type: input.freight_type,
	operation: input.operation,
	emitter: input.emitter,
	addressee: input.addressee,
	transporter: input.transporter,
	invoiceItems: input.invoiceItems,
	order: input.order,
	payment: input.payment,

	operationForeignId: input.operation?.id,
	partnerForeignId: input.operation.isInput
		? input.emitter.id
		: input.addressee.id,
	transporterForeignId: input.transporter?.id,
	branchForeignId: input.branchForeignId ?? (input.operation.isInput
		? input.addressee.id
		: input.emitter.id),
	orderForeignId: input.order?.id ?? null,
	paymentForeignId: input.payment?.id ?? null,
});
