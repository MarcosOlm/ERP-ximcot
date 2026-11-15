import { createFileRoute } from "@tanstack/react-router";
import { TransactionMethodForm } from "#/features/cashier-module/transaction-method/components/transaction-method-form";
export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/tipos-movimentacao/cadastrar",
)({
	component: RouteComponent,
});
function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar tipo de movimentação</h1>
				</header>
				<TransactionMethodForm />
			</div>
		</main>
	);
}
