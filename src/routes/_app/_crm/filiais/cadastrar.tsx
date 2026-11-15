import { createFileRoute } from "@tanstack/react-router";
import { BranchForm } from "#/features/company-module/branch/components/branch-form";
import { companysOptions } from "#/features/company-module/company/company-hook";
export const Route = createFileRoute("/_app/_crm/filiais/cadastrar")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(companysOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const companies = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar filial</h1>
				</header>
				<BranchForm companies={companies} />
			</div>
		</main>
	);
}
