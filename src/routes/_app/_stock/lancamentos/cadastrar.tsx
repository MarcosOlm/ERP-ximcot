import { createFileRoute } from "@tanstack/react-router";
import { InvoiceTabs } from "#/features/invoice-module/invoice/components/invoice-tabs";
import { loadInvoiceFormData } from "#/features/invoice-module/invoice/invoice-page-loader";
export const Route = createFileRoute("/_app/_stock/lancamentos/cadastrar")({
	loader: ({ context }) => loadInvoiceFormData(context.queryClient),
	component: RouteComponent,
});
function RouteComponent() {
	const data = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar lançamento</h1>
					<p className="text-sm-body text-muted-foreground">
						Preencha os dados de cada etapa.
					</p>
				</header>
				<InvoiceTabs data={data} />
			</div>
		</main>
	);
}
