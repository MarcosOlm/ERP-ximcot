import { createFileRoute } from "@tanstack/react-router";
import { BankAccountForm } from "#/features/company-module/bank-account/components/bank-account-form";
import { bankAccountOptions } from "#/features/company-module/bank-account/bank-account-hook";
export const Route = createFileRoute("/_app/_crm/conta-bancaria/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(bankAccountOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar conta bancária</h1>
				</header>
				<BankAccountForm item={item} />
			</div>
		</main>
	);
}
