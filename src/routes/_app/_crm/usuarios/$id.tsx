import { createFileRoute } from "@tanstack/react-router";
import { UserTabs } from "#/features/access-module/user/components/user-tabs";
import { userOptions } from "#/features/access-module/user/user-hook";
import { modulesOptions } from "#/features/access-module/module/module-hook";
import { permissionMethodsOptions } from "#/features/access-module/permission-method/permission-method-hook";
import { branchsOptions } from "#/features/company-module/branch/branch-hook";
export const Route = createFileRoute("/_app/_crm/usuarios/$id")({
	loader: async ({ context, params }) => {
		const [user, modules, methods, branches] = await Promise.all([
			context.queryClient.ensureQueryData(userOptions(params.id)),
			context.queryClient.ensureQueryData(modulesOptions()),
			context.queryClient.ensureQueryData(permissionMethodsOptions()),
			context.queryClient.ensureQueryData(branchsOptions()),
		]);
		return { user, modules, methods, branches };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const { user, modules, methods, branches } = Route.useLoaderData();
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Usuário {user.username}</h1>
				</header>
				<UserTabs
					initialUser={user}
					modules={modules}
					methods={methods}
					branches={branches}
				/>
			</div>
		</main>
	);
}
