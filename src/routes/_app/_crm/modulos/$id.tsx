import { createFileRoute } from "@tanstack/react-router";
import { ModuleForm } from "#/features/access-module/module/components/module-form";
import { moduleOptions } from "#/features/access-module/module/module-hook";
export const Route = createFileRoute("/_app/_crm/modulos/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(moduleOptions(params.id));
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar módulo</h1>
				</header>
				<ModuleForm item={item} />
			</div>
		</main>
	);
}
