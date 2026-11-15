import type {
	Order,
	OrderCreateForm,
	OrderCreateRequest,
	OrderResponse,
	OrderUpdateForm,
	OrderUpdateRequest,
} from "./order-type";
export const orderCreateMapper = (
	input: OrderCreateForm,
): OrderCreateRequest => ({
	sellerForeignId: input.sellerForeignId,
	clientForeignId: input.clientForeignId,
	operationForeignId: input.operationForeignId,
	branchForeignId: input.branchForeignId,
});
export const orderUpdateMapper = (
	input: OrderUpdateForm,
	identity: Pick<OrderUpdateRequest, "id">,
): OrderUpdateRequest => ({
	id: identity.id,
	invoiceForeignId: input.invoiceForeignId || null,
	sellerForeignId: input.sellerForeignId,
	clientForeignId: input.clientForeignId,
	operationForeignId: input.operationForeignId,
	branchForeignId: input.branchForeignId,
});
export const orderResponseMapper = (input: OrderResponse): Order => ({
	id: input.id,
	orderNumber: input.orderNumber,
	invoiceForeignId: input.invoiceForeignId,
	operation: input.operation,
	seller: input.seller,
	client: input.client,
	orderItems: input.orderItems,

	sellerForeignId: input.seller?.id,
	clientForeignId: input.client?.id,
	operationForeignId: input.operation?.id,
	branchForeignId: input.branchForeignId ?? "",
});
