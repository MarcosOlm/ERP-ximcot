import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { currentCashierSessionOptions } from "#/features/cashier-module/cashier-session/cashier-session-hook";
import { CashierSessionRecords } from "#/features/cashier-module/cashier-session/components/cashier-session-records";
import { CashierTransactionForm } from "#/features/cashier-module/cashier-transaction/components/cashier-transaction-form";
import { transactionMethodsOptions } from "#/features/cashier-module/transaction-method/transaction-method-hook";

export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/operacoes-caixa",
)({
	loader: async ({ context }) => {
		const [session, methods] = await Promise.all([
			context.queryClient.fetchQuery(
				currentCashierSessionOptions(context.session.username),
			),
			context.queryClient.ensureQueryData(transactionMethodsOptions()),
		]);
		return { session, methods };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { session: initialSession, methods } = Route.useLoaderData();
	const { session: user } = Route.useRouteContext();
	const current = useQuery({
		...currentCashierSessionOptions(user.username),
		initialData: initialSession,
	});
	const session = current.data;
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Operações do caixa</h1>
					{session && (
						<p className="text-muted-foreground">
							Usuário: {session.user.username}
						</p>
					)}
				</header>
				{current.isError ? (
					<p role="alert">
						Não foi possível atualizar a sessão de caixa. Recarregue a página.
					</p>
				) : session ? (
					<section className="grid gap-lg">
						<CashierTransactionForm
							key={session.id}
							methods={methods}
							onSaved={() => void current.refetch({ cancelRefetch: false })}
						/>
						<CashierSessionRecords session={session} />
					</section>
				) : (
					<section className="grid gap-md">
						<p>Você não possui uma sessão de caixa aberta.</p>
						<Link
							to="/frente-caixa/sessoes/cadastrar"
							className="text-primary underline"
						>
							Abrir sessão
						</Link>
					</section>
				)}
			</div>
		</main>
	);
}
