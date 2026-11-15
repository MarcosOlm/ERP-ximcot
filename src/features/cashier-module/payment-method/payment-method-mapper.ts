import type {
	PaymentMethod,
	PaymentMethodCreateForm,
	PaymentMethodCreateRequest,
	PaymentMethodResponse,
	PaymentMethodUpdateForm,
	PaymentMethodUpdateRequest,
} from "./payment-method-type";
export const paymentMethodCreateMapper = (
	input: PaymentMethodCreateForm,
): PaymentMethodCreateRequest => ({
	method: input.method,
});
export const paymentMethodUpdateMapper = (
	input: PaymentMethodUpdateForm,
	identity: Pick<PaymentMethodUpdateRequest, "id">,
): PaymentMethodUpdateRequest => ({
	id: identity.id,
	method: input.method,
});
export const paymentMethodResponseMapper = (
	input: PaymentMethodResponse,
): PaymentMethod => ({
	id: input.id,
	method: input.method,
});
