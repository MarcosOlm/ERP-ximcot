import { createFileRoute } from "@tanstack/react-router";
import { canEditDetail } from "#/features/auth-module/can-edit-detail";
import { InvoiceTabs } from "#/features/invoice-module/invoice/components/invoice-tabs";
import { invoiceOptions } from "#/features/invoice-module/invoice/invoice-hook";
import { loadInvoiceFormData } from "#/features/invoice-module/invoice/invoice-page-loader";
export const Route = createFileRoute("/_app/_stock/lancamentos/$id")({
	loader: async ({ context, params }) => {
		const invoice = await context.queryClient.ensureQueryData(
			invoiceOptions(params.id),
		);
		const partner = invoice.operation.isInput
			? invoice.emitter
			: invoice.addressee;
		const data = canEditDetail(context.queryClient, "INVOICE")
			? await loadInvoiceFormData(context.queryClient)
			: {
					operations: [invoice.operation],
					partners: [
						{
							...partner,
							partnerItems: [
								{
									isEnable: true,
									partnerType: {
										name: invoice.operation.isInput ? "MANUFACTOR" : "CLIENT",
									},
								},
							],
						},
						...(invoice.transporter
							? [
									{
										...invoice.transporter,
										partnerItems: [
											{
												isEnable: true,
												partnerType: { name: "TRANSPORTER" },
											},
										],
									},
								]
							: []),
					],
					orders: invoice.order ? [invoice.order] : [],
					products: invoice.invoiceItems.map((item) => item.product),
					deposits: invoice.invoiceItems.map((item) => item.deposit),
					accounts: [],
					users: [],
					methods: [],
				};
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
