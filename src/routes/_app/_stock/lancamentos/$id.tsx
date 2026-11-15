import { createFileRoute } from "@tanstack/react-router";
import { InvoiceTabs } from "#/features/invoice-module/invoice/components/invoice-tabs";
import { loadInvoiceFormData } from "#/features/invoice-module/invoice/invoice-page-loader";
import { invoiceOptions } from "#/features/invoice-module/invoice/invoice-hook";
export const Route = createFileRoute("/_app/_stock/lancamentos/$id")({
	loader: async ({ context, params }) => {
		const [invoice, data] = await Promise.all([
			context.queryClient.ensureQueryData(invoiceOptions(params.id)),
			loadInvoiceFormData(context.queryClient),
		]);
		return { invoice, data };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { invoice, data } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">
						Lançamento {invoice.invoiceNumber}
					</h1>
					<p className="text-sm-body text-muted-foreground">
						Altere os campos desejados.
					</p>
				</header>
				<InvoiceTabs initialInvoice={invoice} data={data} />
			</div>
		</main>
	);
}
