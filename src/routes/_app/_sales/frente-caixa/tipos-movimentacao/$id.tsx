import { createFileRoute } from "@tanstack/react-router";
import { TransactionMethodForm } from "#/features/cashier-module/transaction-method/components/transaction-method-form";
import { transactionMethodOptions } from "#/features/cashier-module/transaction-method/transaction-method-hook";
export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/tipos-movimentacao/$id",
)({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(
			transactionMethodOptions(params.id),
		);
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar tipo de movimentação</h1>
				</header>
				<TransactionMethodForm item={item} />
			</div>
		</main>
	);
}
