import { createFileRoute } from "@tanstack/react-router";
import { PartnerTabs } from "#/features/partner-module/partner/components/partner-tabs";
import { partnerTypesOptions } from "#/features/partner-module/partner-type/partner-type-hook";
import { partnerOptions } from "#/features/partner-module/partner/partner-hook";
export const Route = createFileRoute("/_app/_crm/colaboradores/$id")({
	loader: async ({ context, params }) => {
		const [partner, types] = await Promise.all([
			context.queryClient.ensureQueryData(partnerOptions(params.id)),
			context.queryClient.ensureQueryData(partnerTypesOptions()),
		]);
		return { partner, types };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { partner, types } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar parceiro</h1>
				</header>
				<PartnerTabs initialPartner={partner} types={types} />
			</div>
		</main>
	);
}
