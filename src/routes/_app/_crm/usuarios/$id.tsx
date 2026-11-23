import { createFileRoute } from "@tanstack/react-router";
import { modulesOptions } from "#/features/access-module/module/module-hook";
import { permissionMethodsOptions } from "#/features/access-module/permission-method/permission-method-hook";
import { UserTabs } from "#/features/access-module/user/components/user-tabs";
import { userOptions } from "#/features/access-module/user/user-hook";
import { canEditDetail } from "#/features/auth-module/can-edit-detail";
export const Route = createFileRoute("/_app/_crm/usuarios/$id")({
	loader: async ({ context, params }) => {
		const user = await context.queryClient.ensureQueryData(
			userOptions(params.id),
		);
		const canEdit = canEditDetail(context.queryClient, "ACCESS");
		const [modules, methods] = canEdit
			? await Promise.all([
					context.queryClient.ensureQueryData(modulesOptions()),
					context.queryClient.ensureQueryData(permissionMethodsOptions()),
				])
			: [
					Array.from(
						new Map(
							user.permissions.map((item) => [item.module.id, item.module]),
						).values(),
					),
					Array.from(
						new Map(
							user.permissions.map((item) => [
								item.permissionMethod.id,
								item.permissionMethod,
							]),
						).values(),
					),
				];
		return { user, modules, methods };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { user, modules, methods } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Usuário {user.username}</h1>
				</header>
				<UserTabs initialUser={user} modules={modules} methods={methods} />
			</div>
		</main>
	);
}
