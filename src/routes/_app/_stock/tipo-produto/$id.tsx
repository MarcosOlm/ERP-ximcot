import { createFileRoute } from "@tanstack/react-router";
import { ProductTypeForm } from "#/features/product-module/product-type/components/product-type-form";
import { productTypeOptions } from "#/features/product-module/product-type/product-type-hook";
export const Route = createFileRoute("/_app/_stock/tipo-produto/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(productTypeOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar tipo de produto</h1>
				</header>
				<ProductTypeForm item={item} />
			</div>
		</main>
	);
}
