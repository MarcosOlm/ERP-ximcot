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
	instant: input.instant,
	totalValue: input.totalValue,
	bankAccountForeignId: input.bankAccountForeignId,
	cashierSessionForeignId: input.cashierSessionForeignId || null,
	invoiceForeignId: input.invoiceForeignId,
	branchForeignId: input.branchForeignId,
	userForeignId: input.userForeignId,
});
export const paymentUpdateMapper = (
	input: PaymentUpdateForm,
	identity: Pick<PaymentUpdateRequest, "id">,
): PaymentUpdateRequest => ({
	id: identity.id,
	instant: input.instant,
	totalValue: input.totalValue,
	bankAccountForeignId: input.bankAccountForeignId,
	cashierSessionForeignId: input.cashierSessionForeignId || null,
	invoiceForeignId: input.invoiceForeignId,
	branchForeignId: input.branchForeignId,
	userForeignId: input.userForeignId,
});
export const paymentResponseMapper = (input: PaymentResponse): Payment => ({
	id: input.id,
	bankAccountForeignId: input.bankAccountForeignId,
	instant: input.instant,
	totalValue: input.totalValue,
	cashierSessionForeignId: input.cashierSessionForeignId,
	invoiceForeignId: input.invoiceForeignId,
	paymentItems: input.paymentItems,
});
