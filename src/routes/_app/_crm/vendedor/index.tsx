import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { SellerDataTable } from "#/features/order-module/seller/components/seller-data-table";
import { sellersOptions } from "#/features/order-module/seller/seller-hook";
export const Route = createFileRoute("/_app/_crm/vendedor/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(sellersOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const items = Route.useLoaderData();
	const [search, setSearch] = useState("");
	const navigate = useNavigate();
	const filtered = items.filter((item) =>
		JSON.stringify(item).toLowerCase().includes(search.toLowerCase()),
	);
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Vendedores</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex gap-sm">
						<Input
							type="search"
							aria-label="Pesquisar vendedores"
							placeholder="Pesquisar"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/vendedor/cadastrar" })}
						>
							Cadastrar vendedor
						</Button>
					</div>
					<SellerDataTable items={filtered} />
				</section>
			</div>
		</main>
	);
}
