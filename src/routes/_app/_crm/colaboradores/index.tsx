import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
	ListFilters,
	ListPagination,
	useListFilters,
} from "#/components/list-filters";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { PartnersDataTable } from "#/features/partner-module/partner/components/partner-data-table";
import { partnersOptions } from "#/features/partner-module/partner/partner-hook";
import { useFilterOptions } from "#/hooks/use-filter-options";
export const Route = createFileRoute("/_app/_crm/colaboradores/")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(partnersOptions({ page: 1, size: 20 })),
	component: RouteComponent,
});
function RouteComponent() {
	const control = useListFilters();
	const query = useQuery(partnersOptions(control.params));
	const items = query.data ?? [];
	const types = useFilterOptions("/partner-types", "partnerTypes", false);

	const navigate = useNavigate();

	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Colaboradores e parceiros</h1>
				</header>
				<section className="grid gap-md">
					<div className="flex flex-wrap gap-sm">
						<Input
							className="min-w-40 flex-1"
							type="search"
							aria-label="Pesquisar parceiros"
							placeholder="Nome ou documento"
							value={control.params.search ?? ""}
							onChange={(e) =>
								control.apply({ ...control.params, search: e.target.value })
							}
						/>
						<ListFilters
							control={control}
							fields={[
								{ name: "name", label: "Nome" },
								{
									name: "document",
									label: "Documento",
									placeholder: "CPF ou CNPJ",
								},
								{ name: "isEnable", label: "Ativo", type: "boolean" },
								{
									name: "partnerTypeForeignId",
									label: "Tipo de colaborador",
									options: types,
								},
							]}
						/>
						<Button
							type="button"
							onClick={() => navigate({ to: "/colaboradores/cadastrar" })}
						>
							Cadastrar parceiro
						</Button>
					</div>
					{query.isError && (
						<p role="alert" className="text-destructive">
							Não foi possível carregar os registros.{" "}
							<Button variant="outline" onClick={() => query.refetch()}>
								Tentar novamente
							</Button>
						</p>
					)}
					{query.isFetching && <output>Carregando...</output>}
					<PartnersDataTable items={items} />
					<ListPagination
						control={control}
						count={items.length}
						fetching={query.isFetching}
					/>
				</section>
			</div>
		</main>
	);
}
