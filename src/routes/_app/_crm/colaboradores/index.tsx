import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { PartnersDataTable } from "#/features/partner-module/partner/components/partner-data-table";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
export const Route = createFileRoute("/_app/_crm/colaboradores/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(partnersOptions()),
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
					<h1 className="text-xl-display">Colaboradores e parceiros</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex gap-sm">
						<Input
							type="search"
							aria-label="Pesquisar parceiros"
							placeholder="Nome ou documento"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/colaboradores/cadastrar" })}
						>
							Cadastrar parceiro
						</Button>
					</div>
					<PartnersDataTable
						items={items.filter((item) =>
							`${item.name} ${item.document}`
								.toLowerCase()
								.includes(search.toLowerCase()),
						)}
					/>
				</section>
			</div>
		</main>
	);
}
