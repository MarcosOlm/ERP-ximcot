import { createFileRoute } from "@tanstack/react-router";
import { DepositForm } from "#/features/invoice-module/deposit/components/deposit-form";
export const Route = createFileRoute("/_app/_stock/depositos/cadastrar")({
	component: RouteComponent,
});
function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar depósito</h1>
				</header>
				<DepositForm />
			</div>
		</main>
	);
}
