import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { Field, FieldLabel } from "#/components/ui/field";
import { SelectCombobox } from "#/components/ui/select-combobox";
import { InvoiceTabs } from "#/features/invoice-module/invoice/components/invoice-tabs";
import { loadInvoiceFormData } from "#/features/invoice-module/invoice/invoice-page-loader";
import {
	orderOptions,
	ordersOptions,
} from "#/features/order-module/order/order-hook";
export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/faturar-pedido",
)({
	validateSearch: z.object({ orderId: z.string().optional() }),
	loaderDeps: ({ search }) => ({ orderId: search.orderId }),
	loader: async ({ context, deps }) => {
		const [orders, data, order] = await Promise.all([
			context.queryClient.ensureQueryData(ordersOptions()),
			loadInvoiceFormData(context.queryClient),
			deps.orderId
				? context.queryClient.ensureQueryData(orderOptions(deps.orderId))
				: Promise.resolve(null),
		]);
		return { orders, data, order };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { orders, data, order } = Route.useLoaderData();
	const navigate = useNavigate();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Faturar pedido</h1>
				</header>
				<section className="grid gap-lg">
					<Field className="grid gap-1">
						<FieldLabel htmlFor="billing-order">Pedido</FieldLabel>
						<SelectCombobox
							id="billing-order"
							className="h-9 rounded border border-input bg-background px-3"
							value={order?.id ?? ""}
							onChange={(e) =>
								void navigate({
									to: "/frente-caixa/faturar-pedido",
									search: { orderId: e.target.value || undefined },
								})
							}
						>
							<option value="">Selecione</option>
							{orders
								.filter(
									(item) => !item.invoiceForeignId || item.id === order?.id,
								)
								.map((item) => (
									<option key={item.id} value={item.id}>
										#{item.orderNumber} — {item.client.name}
									</option>
								))}
						</SelectCombobox>
					</Field>
					{order && (
						<>
							<section className="grid gap-xs">
								<h2 className="text-lg font-medium">
									Pedido #{order.orderNumber}
								</h2>
								<p>
									{order.client.name} · {order.seller.name}
								</p>
								<p>{order.orderItems.length} itens</p>
							</section>
							<InvoiceTabs
								key={order.id}
								data={data}
								draft={{
									operationForeignId: order.operation.id,
									partnerForeignId: order.client.id,
									orderForeignId: order.id,
									branchForeignId: order.branchForeignId,
								}}
							/>
						</>
					)}
				</section>
			</div>
		</main>
	);
}
