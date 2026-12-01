import { createFileRoute } from "@tanstack/react-router";
import { canEditDetail } from "#/features/auth-module/can-edit-detail";
import { OrderTabs } from "#/features/order-module/order/components/order-tabs";
import { orderOptions } from "#/features/order-module/order/order-hook";
import { loadOrderFormData } from "#/features/order-module/order/order-page-loader";
export const Route = createFileRoute("/_app/_sales/pedido/$id")({
	loader: async ({ context, params }) => {
		const order = await context.queryClient.ensureQueryData(
			orderOptions(params.id),
		);
		const data = canEditDetail(context.queryClient, "ORDER")
			? await loadOrderFormData(context.queryClient)
			: {
					deposits: order.deposit ? [order.deposit] : [],
					sellers: [order.seller],
					clients: [order.client],
					operations: [order.operation],
					products: order.orderItems.map((item) => item.product),
				};
		return { order, data };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { order, data } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Pedido {order.orderNumber}</h1>
				</header>
				<OrderTabs initialOrder={order} data={data} />
			</div>
		</main>
	);
}
