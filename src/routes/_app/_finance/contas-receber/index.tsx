import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
	ListFilters,
	ListPagination,
	useListFilters,
} from "#/components/list-filters";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { InvoiceFinanceDataTable } from "#/features/cashier-module/payment/components/invoice-finance-data-table";
import { invoicesOptions } from "#/features/invoice-module/invoice/invoice-hook";
import { operationsOptions } from "#/features/invoice-module/operation/operation-hook";
import { useFilterOptions } from "#/hooks/use-filter-options";
export const Route = createFileRoute("/_app/_finance/contas-receber/")({
	loader: async ({ context }) => {
		const [invoices, operations] = await Promise.all([
			context.queryClient.ensureQueryData(invoicesOptions()),
			context.queryClient.ensureQueryData(operationsOptions()),
		]);
		const outputs = new Set(
			operations.filter((item) => !item.isInput).map((item) => item.id),
		);
		return invoices.filter((item) => outputs.has(item.operation.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const control = useListFilters();
	const { page = 1, size = 20, ...filters } = control.params;
	const query = useQuery(invoicesOptions(filters));
	const items = (query.data ?? []).filter(
		(item) => item.operation.isInput === false,
	);
	const partners = useFilterOptions("/partners", "partners", true);
	const operationsQuery = useQuery(operationsOptions());
	const operations = (operationsQuery.data ?? [])
		.filter((item) => item.isInput === false)
		.map((item) => ({ value: item.id, label: item.name }));
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Contas a receber</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex flex-wrap gap-sm">
						<Input
							className="min-w-40 flex-1"
							type="search"
							aria-label="Pesquisar contas a receber"
							placeholder="Documento ou parceiro"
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
							]}
						/>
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
					<InvoiceFinanceDataTable
						items={items.slice((page - 1) * size, page * size)}
					/>
					<ListPagination
						control={control}
						count={items.length}
						hasNext={items.length > page * size}
						fetching={query.isFetching}
					/>
				</section>
			</div>
		</main>
	);
}
