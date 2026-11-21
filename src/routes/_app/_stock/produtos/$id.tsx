import { createFileRoute } from "@tanstack/react-router";
import { ProductTabs } from "#/features/product-module/product/components/product-tabs";
import { productOptions } from "#/features/product-module/product/product-hook";
import { loadProductFormData } from "#/features/product-module/product/product-page-loader";
export const Route = createFileRoute("/_app/_stock/produtos/$id")({
	loader: async ({ context, params }) => {
		const [product, data] = await Promise.all([
			context.queryClient.ensureQueryData(productOptions(params.id)),
			loadProductFormData(context.queryClient),
		]);
		return { product, data };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { product, data } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar produto</h1>
				</header>
				<ProductTabs key={product.id} initialProduct={product} data={data} />
			</div>
		</main>
	);
}
