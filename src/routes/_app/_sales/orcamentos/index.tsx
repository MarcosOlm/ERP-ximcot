import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { OrderDataTable } from "#/features/order-module/order/components/order-data-table";
import { ordersOptions } from "#/features/order-module/order/order-hook";
export const Route = createFileRoute("/_app/_sales/orcamentos/")({
	loader: ({ context }) => context.queryClient.ensureQueryData(ordersOptions()),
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
					<h1 className="text-xl-display">Orçamentos</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex gap-sm">
						<Input
							type="search"
							aria-label="Pesquisar orçamentos"
							placeholder="Número, vendedor ou cliente"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/orcamentos/cadastrar" })}
						>
							Cadastrar orçamento
						</Button>
					</div>
					<OrderDataTable
						items={items.filter((item) =>
							`${item.orderNumber} ${item.seller?.name} ${item.client?.name}`
								.toLowerCase()
								.includes(search.toLowerCase()),
						)}
					/>
				</section>
			</div>
		</main>
	);
}
