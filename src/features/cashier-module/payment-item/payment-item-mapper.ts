import type {
	PaymentItem,
	PaymentItemCreateForm,
	PaymentItemCreateRequest,
	PaymentItemResponse,
	PaymentItemUpdateForm,
	PaymentItemUpdateRequest,
} from "./payment-item-type";
export const paymentItemCreateMapper = (
	input: PaymentItemCreateForm,
): PaymentItemCreateRequest => ({
	paymentForeignId: input.paymentForeignId,
	paymentMethodForeignId: input.paymentMethodForeignId,
	paymentDate: input.paymentDate,
	installmentPrice: input.installmentPrice,
	isPaid: input.isPaid,
});
export const paymentItemUpdateMapper = (
	input: PaymentItemUpdateForm,
	identity: Pick<PaymentItemUpdateRequest, "id">,
): PaymentItemUpdateRequest => ({
	id: identity.id,
	paymentForeignId: input.paymentForeignId,
	paymentMethodForeignId: input.paymentMethodForeignId,
	paymentDate: input.paymentDate,
	installmentPrice: input.installmentPrice,
	isPaid: input.isPaid,
});
export const paymentItemResponseMapper = (
	input: PaymentItemResponse,
): PaymentItem => ({
	id: input.id,
	paymentForeignId: input.paymentForeignId,
	paymentMethod: input.paymentMethod,
	paymentDate: input.paymentDate,
	installmentPrice: input.installmentPrice,
	isPaid: input.isPaid,

	paymentMethodForeignId: input.paymentMethod?.id,
});
