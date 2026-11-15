import { useState } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { CashierTransactionForm } from "#/features/cashier-module/cashier-transaction/components/cashier-transaction-form";
import { CashierTransactionDataTable } from "#/features/cashier-module/cashier-transaction/components/cashier-transaction-data-table";
import { cashierTransactionsOptions } from "#/features/cashier-module/cashier-transaction/cashier-transaction-hook";
import { transactionMethodsOptions } from "#/features/cashier-module/transaction-method/transaction-method-hook";
export const Route = createFileRoute(
	"/_app/_sales/frente-caixa/operacoes-caixa",
)({
	loader: async ({ context }) => {
		const [items, methods] = await Promise.all([
			context.queryClient.ensureQueryData(cashierTransactionsOptions()),
			context.queryClient.ensureQueryData(transactionMethodsOptions()),
		]);
		return { items, methods };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { items, methods } = Route.useLoaderData();
	const [created, setCreated] = useState(items);
	const router = useRouter();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Operações do caixa</h1>
				</header>
				<section className="grid gap-lg">
					<CashierTransactionForm
						methods={methods}
						onSaved={(item) => {
							setCreated((current) => [item, ...current]);
							void router.invalidate();
						}}
					/>
					<CashierTransactionDataTable items={created} methods={methods} />
				</section>
			</div>
		</main>
	);
}
