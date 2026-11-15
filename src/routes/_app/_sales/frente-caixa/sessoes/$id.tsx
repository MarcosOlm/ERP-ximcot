import { createFileRoute } from "@tanstack/react-router";
import { CashierSessionForm } from "#/features/cashier-module/cashier-session/components/cashier-session-form";
import { cashierSessionOptions } from "#/features/cashier-module/cashier-session/cashier-session-hook";
export const Route = createFileRoute("/_app/_sales/frente-caixa/sessoes/$id")({
	loader: ({ context, params }) =>
		context.queryClient.ensureQueryData(cashierSessionOptions(params.id)),
	component: RouteComponent,
});
function RouteComponent() {
	const session = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Sessão de caixa</h1>
				</header>
				<CashierSessionForm session={session} />
			</div>
		</main>
	);
}
