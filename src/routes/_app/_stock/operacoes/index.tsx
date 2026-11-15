import { FunnelIcon, PlusCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { OperationDataTable } from "#/features/invoice-module/operation/components/operation-data-table";

export const Route = createFileRoute("/_app/_stock/operacoes/")({
	component: RouteComponent,
});

function RouteComponent() {
	const navigate = useNavigate();

	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background shadow-[-24px_0_38px_rgba(24,24,22,0.035)]">
			<div className="mx-auto w-full px-lg pt-xl pb-[calc(var(--space-xl)*2)] sm:px-xl lg:px-[calc(var(--space-xl)*2)] lg:pt-[calc(var(--space-xl)*1.75)] xl:px-[calc(var(--space-xl)*2.5)]">
				<header className="mb-lg flex items-start gap-sm">
					<section>
						<h1 className="text-xl-display">Operações</h1>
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
							placeholder="Pesquise uma operação por nome..."
							type="search"
						/>
						<Button aria-label="Filtrar operações" className="rounded">
							<FunnelIcon />
						</Button>
						<Button
							className="rounded"
							onClick={() => navigate({ to: "/operacoes/cadastrar" })}
							type="button"
						>
							Cadastrar operação
							<PlusCircleIcon />
						</Button>
					</form>
					<OperationDataTable />
				</section>
			</div>
		</main>
	);
}
