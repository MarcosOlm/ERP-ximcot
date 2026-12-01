import { createFileRoute } from "@tanstack/react-router";
import { ProductTabs } from "#/features/product-module/product/components/product-tabs";
import { loadProductFormData } from "#/features/product-module/product/product-page-loader";
import { getLastProductCode } from "#/features/product-module/product/product-service";
export const Route = createFileRoute("/_app/_stock/produtos/cadastrar")({
	loader: async ({ context }) => {
		const [data, lastProductCode] = await Promise.all([
			loadProductFormData(context.queryClient),
			getLastProductCode(),
		]);
		const nextCode = Number(lastProductCode) + 1;
		return {
			...data,
			initialCode:
				Number.isSafeInteger(nextCode) && nextCode > 0 ? String(nextCode) : "",
		};
	},
	component: RouteComponent,
});
function RouteComponent() {
	const data = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar produto</h1>
				</header>
				<ProductTabs data={data} />
			</div>
		</main>
	);
}
