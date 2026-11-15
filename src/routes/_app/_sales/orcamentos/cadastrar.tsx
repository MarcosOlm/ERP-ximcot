import { createFileRoute } from "@tanstack/react-router";
import { OrderTabs } from "#/features/order-module/order/components/order-tabs";
import { loadOrderFormData } from "#/features/order-module/order/order-page-loader";
export const Route = createFileRoute("/_app/_sales/orcamentos/cadastrar")({
	loader: ({ context }) => loadOrderFormData(context.queryClient),
	component: RouteComponent,
});
function RouteComponent() {
	const data = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar orçamento</h1>
				</header>
				<OrderTabs data={data} />
			</div>
		</main>
	);
}
