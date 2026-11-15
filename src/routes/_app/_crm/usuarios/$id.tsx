import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { UserForm } from "#/features/access-module/user/components/user-form";
import { PermissionForm } from "#/features/access-module/permission/components/permission-form";
import { EmploymentForm } from "#/features/company-module/employment/components/employment-form";
import { userOptions } from "#/features/access-module/user/user-hook";
import { getUser } from "#/features/access-module/user/user-service";
import { modulesOptions } from "#/features/access-module/module/module-hook";
import { permissionMethodsOptions } from "#/features/access-module/permission-method/permission-method-hook";
import { companysOptions } from "#/features/company-module/company/company-hook";
export const Route = createFileRoute("/_app/_crm/usuarios/$id")({
	loader: async ({ context, params }) => {
		const [user, modules, methods, companies] = await Promise.all([
			context.queryClient.ensureQueryData(userOptions(params.id)),
			context.queryClient.ensureQueryData(modulesOptions()),
			context.queryClient.ensureQueryData(permissionMethodsOptions()),
			context.queryClient.ensureQueryData(companysOptions()),
		]);
		return { user, modules, methods, companies };
	},
	component: RouteComponent,
});
function RouteComponent() {
	const {
		user: initialUser,
		modules,
		methods,
		companies,
	} = Route.useLoaderData();
	const [user, setUser] = useState(initialUser);
	async function refresh() {
		setUser(await getUser(user.id));
	}
	return (
		<main className="min-h-svh min-w-0 flex-1 overflow-x-hidden bg-background">
			<div className="mx-auto w-full px-lg pt-xl pb-xl sm:px-xl lg:px-[calc(var(--space-xl)*2)]">
				<header className="mb-lg">
					<h1 className="text-xl-display">Usuário {user.username}</h1>
				</header>
				<Tabs defaultValue="general">
					<TabsList variant="line" className="w-full justify-start">
						<TabsTrigger value="general">Dados gerais</TabsTrigger>
						<TabsTrigger value="permissions">Permissões</TabsTrigger>
						<TabsTrigger value="companies">Empresas</TabsTrigger>
					</TabsList>
					<TabsContent value="general">
						<UserForm item={user} onSaved={refresh} />
					</TabsContent>
					<TabsContent value="permissions">
						<PermissionForm
							user={user}
							modules={modules}
							methods={methods}
							onSaved={refresh}
						/>
					</TabsContent>
					<TabsContent value="companies">
						<EmploymentForm
							user={user}
							companies={companies}
							onSaved={refresh}
						/>
					</TabsContent>
				</Tabs>
			</div>
		</main>
	);
}
