import { createFileRoute } from "@tanstack/react-router";
import { ReadOnlyScope, useReadOnly } from "#/components/read-only-scope";
import { cashierSessionOptions } from "#/features/cashier-module/cashier-session/cashier-session-hook";
import { CashierSessionForm } from "#/features/cashier-module/cashier-session/components/cashier-session-form";
import { CashierSessionRecords } from "#/features/cashier-module/cashier-session/components/cashier-session-records";
export const Route = createFileRoute("/_app/_sales/frente-caixa/sessoes/$id")({
	loader: ({ context, params }) =>
		context.queryClient.fetchQuery(cashierSessionOptions(params.id)),
	component: RouteComponent,
});
function RouteComponent() {
	const session = Route.useLoaderData();
	const { session: user } = Route.useRouteContext();
	const readOnly = useReadOnly();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Sessão de caixa</h1>
					<p className="text-muted-foreground">
						Usuário: {session.user.username}
					</p>
				</header>
				<div className="grid gap-lg">
					<ReadOnlyScope
						readOnly={readOnly || session.user.username !== user.username}
					>
						<CashierSessionForm key={session.id} session={session} />
					</ReadOnlyScope>
					<CashierSessionRecords session={session} />
				</div>
			</div>
		</main>
	);
}
