import { createFileRoute } from "@tanstack/react-router";
import { DepositForm } from "#/features/invoice-module/deposit/components/deposit-form";
import { depositOptions } from "#/features/invoice-module/deposit/deposit-hook";
export const Route = createFileRoute("/_app/_stock/depositos/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(depositOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar depósito</h1>
				</header>
				<DepositForm item={item} />
			</div>
		</main>
	);
}
