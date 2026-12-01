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
	depositForeignId: input.depositForeignId,
	sellerForeignId: input.sellerForeignId,
	clientForeignId: input.clientForeignId,
	operationForeignId: input.operationForeignId,
});
export const orderUpdateMapper = (
	input: OrderUpdateForm,
	identity: Pick<OrderUpdateRequest, "id">,
): OrderUpdateRequest => ({
	depositForeignId: input.depositForeignId,
	id: identity.id,
	invoiceForeignId: input.invoiceForeignId || null,
	sellerForeignId: input.sellerForeignId,
	clientForeignId: input.clientForeignId,
	operationForeignId: input.operationForeignId,
});
export const orderResponseMapper = (input: OrderResponse): Order => ({
	deposit: input.deposit,
	depositForeignId: input.deposit?.id ?? "",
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
