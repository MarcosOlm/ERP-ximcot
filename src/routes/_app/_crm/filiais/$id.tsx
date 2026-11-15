import { createFileRoute } from "@tanstack/react-router";
import { BranchForm } from "#/features/company-module/branch/components/branch-form";
import { branchOptions } from "#/features/company-module/branch/branch-hook";
import { companysOptions } from "#/features/company-module/company/company-hook";
export const Route = createFileRoute("/_app/_crm/filiais/$id")({
	loader: async ({ context, params }) => {
		const [item, companies] = await Promise.all([
			context.queryClient.ensureQueryData(branchOptions(params.id)),
			context.queryClient.ensureQueryData(companysOptions()),
		]);
		return { item, companies };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { item, companies } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar filial</h1>
				</header>
				<BranchForm item={item} companies={companies} />
			</div>
		</main>
	);
}
