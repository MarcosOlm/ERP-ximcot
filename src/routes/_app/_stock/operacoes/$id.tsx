import { createFileRoute } from "@tanstack/react-router";
import { OperationForm } from "#/features/invoice-module/operation/components/operation-form";
import { operationOptions } from "#/features/invoice-module/operation/operation-hook";
export const Route = createFileRoute("/_app/_stock/operacoes/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(operationOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar operação</h1>
				</header>
				<OperationForm item={item} />
			</div>
		</main>
	);
}
