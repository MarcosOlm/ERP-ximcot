import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { CashierOrderDataTable } from "#/features/cashier-module/components/cashier-order-data-table";
import { ordersWithoutInvoiceOptions } from "#/features/order-module/order/order-hook";
export const Route = createFileRoute("/_app/_sales/frente-caixa/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(ordersWithoutInvoiceOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const items = Route.useLoaderData();
	const navigate = useNavigate();
	const [search, setSearch] = useState("");
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Frente de caixa</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex gap-sm">
						<Input
							type="search"
							aria-label="Pesquisar pedidos"
							placeholder="Número, cliente ou vendedor"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/frente-caixa/operacoes-caixa" })}
						>
							Operações do caixa
						</Button>
					</div>
					<CashierOrderDataTable
						items={items.filter((item) =>
							`${item.orderNumber} ${item.client.name} ${item.seller.name}`
								.toLowerCase()
								.includes(search.toLowerCase()),
						)}
					/>
				</section>
			</div>
		</main>
	);
}
