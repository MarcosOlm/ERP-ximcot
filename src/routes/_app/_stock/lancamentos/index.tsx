import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { InvoicesDataTable } from "#/features/invoice-module/invoice/components/invoice-data-table";
import { invoicesOptions } from "#/features/invoice-module/invoice/invoice-hook";
import { PlusCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
export const Route = createFileRoute("/_app/_stock/lancamentos/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(invoicesOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const invoices = Route.useLoaderData();
	const navigate = useNavigate();
	const [search, setSearch] = useState("");
	const filtered = invoices.filter((item) =>
		`${item.invoiceNumber} ${item.operation?.name} ${item.emitter.name} ${item.addressee.name} ${item.transporter?.name}`
			.toLowerCase()
			.includes(search.toLowerCase()),
	);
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
					<div className="flex gap-sm">
						<Input
							aria-label="Pesquisar lançamentos"
							placeholder="Número, operação ou parceiro"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/lancamentos/cadastrar" })}
						>
							Cadastrar lançamento <PlusCircleIcon />
						</Button>
					</div>
					<InvoicesDataTable invoices={filtered} />
				</section>
			</div>
		</main>
	);
}
