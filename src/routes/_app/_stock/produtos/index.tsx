import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { ProductDataTable } from "#/features/product-module/product/components/product-data-table";
import { productsOptions } from "#/features/product-module/product/product-hook";
export const Route = createFileRoute("/_app/_stock/produtos/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(productsOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const items = Route.useLoaderData();
	const navigate = useNavigate();
	const [search, setSearch] = useState("");
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Produtos</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex gap-sm">
						<Input
							type="search"
							aria-label="Pesquisar produtos"
							placeholder="Código ou descrição"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/produtos/cadastrar" })}
						>
							Cadastrar produto
						</Button>
					</div>
					<ProductDataTable
						items={items.filter((item) =>
							`${item.code} ${item.description}`
								.toLowerCase()
								.includes(search.toLowerCase()),
						)}
					/>
				</section>
			</div>
		</main>
	);
}
