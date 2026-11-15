import { createFileRoute } from "@tanstack/react-router";
import { PartnerTypeForm } from "#/features/partner-module/partner-type/components/partner-type-form";
import { partnerTypeOptions } from "#/features/partner-module/partner-type/partner-type-hook";
export const Route = createFileRoute("/_app/_crm/tipos-parceiro/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(partnerTypeOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar tipo de parceiro</h1>
				</header>
				<PartnerTypeForm item={item} />
			</div>
		</main>
	);
}
