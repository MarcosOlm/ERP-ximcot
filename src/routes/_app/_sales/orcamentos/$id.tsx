import { createFileRoute } from "@tanstack/react-router";
import { OrderTabs } from "#/features/order-module/order/components/order-tabs";
import { loadOrderFormData } from "#/features/order-module/order/order-page-loader";
import { orderOptions } from "#/features/order-module/order/order-hook";
export const Route = createFileRoute("/_app/_sales/orcamentos/$id")({
	loader: async ({ context, params }) => {
		const [order, data] = await Promise.all([
			context.queryClient.ensureQueryData(orderOptions(params.id)),
			loadOrderFormData(context.queryClient),
		]);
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
					<h1 className="text-xl-display">Orçamento {order.orderNumber}</h1>
				</header>
				<OrderTabs initialOrder={order} data={data} />
			</div>
		</main>
	);
}
