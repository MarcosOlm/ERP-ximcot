import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { CashierSessionDataTable } from "#/features/cashier-module/cashier-session/components/cashier-session-data-table";
import { cashierSessionsOptions } from "#/features/cashier-module/cashier-session/cashier-session-hook";
export const Route = createFileRoute("/_app/_sales/frente-caixa/sessoes/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(cashierSessionsOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const items = Route.useLoaderData();
	const navigate = useNavigate();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg flex items-center justify-between">
					<h1 className="text-xl-display">Sessões de caixa</h1>
					<Button
						onClick={() => navigate({ to: "/frente-caixa/sessoes/cadastrar" })}
					>
						Abrir sessão
					</Button>
				</header>
				<CashierSessionDataTable items={items} />
			</div>
		</main>
	);
}
