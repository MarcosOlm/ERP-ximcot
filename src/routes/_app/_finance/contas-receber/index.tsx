import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Input } from "#/components/ui/input";
import { InvoiceFinanceDataTable } from "#/features/cashier-module/payment/components/invoice-finance-data-table";
import { invoicesOptions } from "#/features/invoice-module/invoice/invoice-hook";
import { operationsOptions } from "#/features/invoice-module/operation/operation-hook";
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
	const items = Route.useLoaderData();
	const [search, setSearch] = useState("");
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Contas a receber</h1>
				</header>
				<section className="grid gap-md">
					<Input
						type="search"
						aria-label="Pesquisar contas a receber"
						placeholder="Documento ou parceiro"
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>
					<InvoiceFinanceDataTable
						items={items.filter((item) =>
							`${item.invoiceNumber} ${item.order?.client?.name}`
								.toLowerCase()
								.includes(search.toLowerCase()),
						)}
					/>
				</section>
			</div>
		</main>
	);
}
