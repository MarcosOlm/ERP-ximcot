import type {
	OrderItem,
	OrderItemCreateForm,
	OrderItemCreateRequest,
	OrderItemResponse,
	OrderItemUpdateForm,
	OrderItemUpdateRequest,
} from "./order-item-type";
export const orderItemCreateMapper = (
	input: OrderItemCreateForm,
): OrderItemCreateRequest => ({
	orderForeignId: input.orderForeignId,
	sellingPrice: input.sellingPrice,
	discount: input.discount,
	quantity: input.quantity,
	productCode: input.productCode,
});
export const orderItemUpdateMapper = (
	input: OrderItemUpdateForm,
	identity: Pick<OrderItemUpdateRequest, "id">,
): OrderItemUpdateRequest => ({
	id: identity.id,
	orderForeignId: input.orderForeignId,
	sellingPrice: input.sellingPrice,
	discount: input.discount,
	quantity: input.quantity,
	productCode: input.productCode,
});
export const orderItemResponseMapper = (
	input: OrderItemResponse,
): OrderItem => ({
	id: input.id,
	orderForeignId: input.orderForeignId,
	sellingPrice: input.sellingPrice,
	discount: input.discount,
	quantity: input.quantity,
	product: input.product,
});
