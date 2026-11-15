import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { TransactionMethodDataTable } from "#/features/cashier-module/transaction-method/components/transaction-method-data-table";
import { transactionMethodsOptions } from "#/features/cashier-module/transaction-method/transaction-method-hook";
export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/tipos-movimentacao/",
)({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(transactionMethodsOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const items = Route.useLoaderData();
	const [search, setSearch] = useState("");
	const navigate = useNavigate();
	const filtered = items.filter((item) =>
		JSON.stringify(item).toLowerCase().includes(search.toLowerCase()),
	);
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Tipos de movimentação</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex gap-sm">
						<Input
							type="search"
							aria-label="Pesquisar tipos de movimentação"
							placeholder="Pesquisar"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() =>
								navigate({ to: "/frente-caixa/tipos-movimentacao/cadastrar" })
							}
						>
							Cadastrar tipo de movimentação
						</Button>
					</div>
					<TransactionMethodDataTable items={filtered} />
				</section>
			</div>
		</main>
	);
}
