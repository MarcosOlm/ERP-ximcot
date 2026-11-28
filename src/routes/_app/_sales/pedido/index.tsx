import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
	ListFilters,
	ListPagination,
	useListFilters,
} from "#/components/list-filters";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { OrderDataTable } from "#/features/order-module/order/components/order-data-table";
import { ordersOptions } from "#/features/order-module/order/order-hook";
import { useFilterOptions } from "#/hooks/use-filter-options";
export const Route = createFileRoute("/_app/_sales/pedido/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(ordersOptions({ page: 1, size: 20 })),
	component: RouteComponent,
});
function RouteComponent() {
	const control = useListFilters();
	const query = useQuery(ordersOptions(control.params));
	const items = query.data ?? [];
	const partners = useFilterOptions("/partners", "partners", true);
	const sellers = useFilterOptions("/sellers", "sellers", false);
	const operations = useFilterOptions("/operations", "operations", false);

	const navigate = useNavigate();

	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Pedidos</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex flex-wrap gap-sm">
						<Input
							className="min-w-40 flex-1"
							type="search"
							aria-label="Pesquisar pedidos"
							placeholder="Número, vendedor ou cliente"
							value={control.params.search ?? ""}
							onChange={(e) =>
								control.apply({ ...control.params, search: e.target.value })
							}
						/>
						<ListFilters
							control={control}
							fields={[
								{ name: "orderNumber", label: "Número", type: "number" },
								{
									name: "clientForeignId",
									label: "Cliente",
									options: partners,
								},
								{
									name: "sellerForeignId",
									label: "Vendedor",
									options: sellers,
								},
								{
									name: "operationForeignId",
									label: "Operação",
									options: operations,
								},
							]}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/pedido/cadastrar" })}
						>
							Cadastrar pedido
						</Button>
					</div>
					{query.isError && (
						<p role="alert" className="text-destructive">
							Não foi possível carregar os registros.{" "}
							<Button variant="outline" onClick={() => query.refetch()}>
								Tentar novamente
							</Button>
						</p>
					)}
					{query.isFetching && <output>Carregando...</output>}
					<OrderDataTable items={items} />
					<ListPagination
						control={control}
						count={items.length}
						fetching={query.isFetching}
					/>
				</section>
			</div>
		</main>
	);
}
