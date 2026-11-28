import { PlusCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
	ListFilters,
	ListPagination,
	useListFilters,
} from "#/components/list-filters";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { InvoicesDataTable } from "#/features/invoice-module/invoice/components/invoice-data-table";
import { invoicesOptions } from "#/features/invoice-module/invoice/invoice-hook";
import { useFilterOptions } from "#/hooks/use-filter-options";
export const Route = createFileRoute("/_app/_stock/lancamentos/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(invoicesOptions({ page: 1, size: 20 })),
	component: RouteComponent,
});
function RouteComponent() {
	const control = useListFilters();
	const query = useQuery(invoicesOptions(control.params));
	const invoices = query.data ?? [];
	const partners = useFilterOptions("/partners", "partners", true);
	const operations = useFilterOptions("/operations", "operations", false);

	const navigate = useNavigate();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Lançamentos</h1>
					<p className="text-sm-body text-muted-foreground">
						Consulte e altere lançamentos.
					</p>
				</header>
				<section className="grid gap-md">
					<div className="flex flex-wrap gap-sm">
						<Input
							className="min-w-40 flex-1"
							aria-label="Pesquisar lançamentos"
							placeholder="Número, operação ou parceiro"
							value={control.params.search ?? ""}
							onChange={(e) =>
								control.apply({ ...control.params, search: e.target.value })
							}
						/>
						<ListFilters
							control={control}
							fields={[
								{ name: "invoiceNumber", label: "Número", type: "number" },
								{
									name: "partnerForeignId",
									label: "Parceiro",
									options: partners,
								},
								{
									name: "operationForeignId",
									label: "Operação",
									options: operations,
								},
								{
									name: "transporterForeignId",
									label: "Transportadora",
									options: partners,
								},
							]}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/lancamentos/cadastrar" })}
						>
							Cadastrar lançamento <PlusCircleIcon />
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
					<InvoicesDataTable invoices={invoices} />
					<ListPagination
						control={control}
						count={invoices.length}
						fetching={query.isFetching}
					/>
				</section>
			</div>
		</main>
	);
}
