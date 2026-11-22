import type {
	Payment,
	PaymentCreateForm,
	PaymentCreateRequest,
	PaymentResponse,
	PaymentUpdateForm,
	PaymentUpdateRequest,
} from "./payment-type";
export const paymentCreateMapper = (
	input: PaymentCreateForm,
): PaymentCreateRequest => ({
	totalValue: input.totalValue,
	bankAccountForeignId: input.bankAccountForeignId,
	cashierSessionForeignId: input.cashierSessionForeignId || null,
	invoiceForeignId: input.invoiceForeignId,
});
export const paymentUpdateMapper = (
	input: PaymentUpdateForm,
	identity: Pick<PaymentUpdateRequest, "id">,
): PaymentUpdateRequest => ({
	id: identity.id,
	totalValue: input.totalValue,
	bankAccountForeignId: input.bankAccountForeignId,
	cashierSessionForeignId: input.cashierSessionForeignId || null,
	invoiceForeignId: input.invoiceForeignId,
});
export const paymentResponseMapper = (input: PaymentResponse): Payment => ({
	id: input.id,
	bankAccountForeignId: input.bankAccountForeignId,
	totalValue: input.totalValue,
	cashierSessionForeignId: input.cashierSessionForeignId,
	invoiceForeignId: input.invoiceForeignId,
	paymentItems: input.paymentItems,
});
