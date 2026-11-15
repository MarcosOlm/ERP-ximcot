import { createFileRoute } from "@tanstack/react-router";
import { TaxForm } from "#/features/product-module/tax/components/tax-form";
export const Route = createFileRoute("/_app/_stock/tributacoes/cadastrar")({
	component: RouteComponent,
});
function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar tributação</h1>
				</header>
				<TaxForm />
			</div>
		</main>
	);
}
