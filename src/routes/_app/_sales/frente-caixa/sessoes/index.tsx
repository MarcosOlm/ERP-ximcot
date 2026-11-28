import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
	ListFilters,
	ListPagination,
	useListFilters,
} from "#/components/list-filters";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { cashierSessionsOptions } from "#/features/cashier-module/cashier-session/cashier-session-hook";
import { CashierSessionDataTable } from "#/features/cashier-module/cashier-session/components/cashier-session-data-table";
export const Route = createFileRoute("/_app/_sales/frente-caixa/sessoes/")({
	loader: ({ context }) =>
		context.queryClient.fetchQuery(
			cashierSessionsOptions({ page: 1, size: 20 }),
		),
	component: RouteComponent,
});
function RouteComponent() {
	const control = useListFilters();
	const query = useQuery(cashierSessionsOptions(control.params));
	const items = query.data ?? [];
	const navigate = useNavigate();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg flex items-center justify-between">
					<h1 className="text-xl-display">Sessões de caixa</h1>
					<Button
						onClick={() => navigate({ to: "/frente-caixa/sessoes/cadastrar" })}
					>
						Abrir sessão
					</Button>
				</header>
				<div className="mb-md flex flex-wrap gap-sm">
					<Input
						className="min-w-40 flex-1"
						type="search"
						aria-label="Pesquisar sessões"
						placeholder="Pesquisar sessões"
						value={control.params.search ?? ""}
						onChange={(event) =>
							control.apply({ ...control.params, search: event.target.value })
						}
					/>
					<ListFilters
						control={control}
						fields={[
							{ name: "isOpen", label: "Em aberto", type: "boolean" },
							{ name: "dateFrom", label: "Data inicial", type: "date" },
							{ name: "dateTo", label: "Data final", type: "date" },
						]}
					/>
				</div>
				{query.isError && (
					<p role="alert" className="text-destructive">
						Não foi possível carregar as sessões.{" "}
						<Button variant="outline" onClick={() => query.refetch()}>
							Tentar novamente
						</Button>
					</p>
				)}
				{query.isFetching && <output>Carregando...</output>}
				<CashierSessionDataTable items={items} />
				<ListPagination
					control={control}
					count={items.length}
					fetching={query.isFetching}
				/>
			</div>
		</main>
	);
}
