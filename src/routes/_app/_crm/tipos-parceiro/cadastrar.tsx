import { createFileRoute } from "@tanstack/react-router";
import { PartnerTypeForm } from "#/features/partner-module/partner-type/components/partner-type-form";
export const Route = createFileRoute("/_app/_crm/tipos-parceiro/cadastrar")({
	component: RouteComponent,
});
function RouteComponent() {
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Cadastrar tipo de parceiro</h1>
				</header>
				<PartnerTypeForm />
			</div>
		</main>
	);
}
