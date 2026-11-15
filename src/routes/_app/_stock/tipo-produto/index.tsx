import { FunnelIcon, PlusCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { ProductTypeDataTable } from "#/features/product-module/product-type/components/product-type-data-table";

export const Route = createFileRoute("/_app/_stock/tipo-produto/")({
	component: RouteComponent,
});

function RouteComponent() {
	const navigate = useNavigate();

	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
			<div className="mx-auto w-full px-lg pt-xl pb-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
				<header className="mb-lg flex items-start gap-sm">
					<section>
						<h1 className="text-xl-display">Tipos de produto</h1>
						<p className="text-sm-body text-muted-foreground/60">
							Catálogo de pesquisa.
						</p>
					</section>
				</header>

				<section className="flex flex-col gap-md">
					<form
						className="flex gap-md"
						onSubmit={(event) => event.preventDefault()}
					>
						<Input
							className="rounded"
							placeholder="Pesquise um tipo de produto..."
							type="search"
						/>
						<Button aria-label="Filtrar tipos de produto" className="rounded">
							<FunnelIcon />
						</Button>
						<Button
							className="rounded"
							onClick={() => navigate({ to: "/tipo-produto/cadastrar" })}
							type="button"
						>
							Cadastrar tipo
							<PlusCircleIcon />
						</Button>
					</form>
					<ProductTypeDataTable />
				</section>
			</div>
		</main>
	);
}
