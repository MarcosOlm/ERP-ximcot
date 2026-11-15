import { createFileRoute } from "@tanstack/react-router";
import { SellerForm } from "#/features/order-module/seller/components/seller-form";
import { sellerOptions } from "#/features/order-module/seller/seller-hook";
export const Route = createFileRoute("/_app/_crm/vendedor/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(sellerOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar vendedor</h1>
				</header>
				<SellerForm item={item} />
			</div>
		</main>
	);
}
