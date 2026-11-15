import { createFileRoute } from "@tanstack/react-router";
import { PermissionMethodForm } from "#/features/access-module/permission-method/components/permission-method-form";
import { permissionMethodOptions } from "#/features/access-module/permission-method/permission-method-hook";
export const Route = createFileRoute("/_app/_crm/metodos-permissao/$id")({
	loader: async ({ context, params }) => {
		return context.queryClient.ensureQueryData(
			permissionMethodOptions(params.id),
		);
	},
	component: RouteComponent,
});
function RouteComponent() {
	const item = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Alterar método de permissão</h1>
				</header>
				<PermissionMethodForm item={item} />
			</div>
		</main>
	);
}
