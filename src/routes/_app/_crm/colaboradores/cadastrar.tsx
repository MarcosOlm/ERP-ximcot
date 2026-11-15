import { createFileRoute } from "@tanstack/react-router";
import { PartnerTabs } from "#/features/partner-module/partner/components/partner-tabs";
import { partnerTypesOptions } from "#/features/partner-module/partner-type/partner-type-hook";
export const Route = createFileRoute("/_app/_crm/colaboradores/cadastrar")({
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(partnerTypesOptions()),
	component: RouteComponent,
});
function RouteComponent() {
	const types = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar parceiro</h1>
				</header>
				<PartnerTabs types={types} />
			</div>
		</main>
	);
}
