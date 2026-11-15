import { createFileRoute } from "@tanstack/react-router";
import { PaymentMethodForm } from "#/features/cashier-module/payment-method/components/payment-method-form";
import { paymentMethodOptions } from "#/features/cashier-module/payment-method/payment-method-hook";
export const Route = createFileRoute("/_app/_finance/formas-pagamento/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(paymentMethodOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar forma de pagamento</h1>
				</header>
				<PaymentMethodForm item={item} />
			</div>
		</main>
	);
}
