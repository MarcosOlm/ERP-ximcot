import {
	createFileRoute,
	Outlet,
	redirect,
	useLocation,
	useMatches,
} from "@tanstack/react-router";
import { isAxiosError } from "axios";
import { AppSidebar } from "#/components/app-sidebar";
import { ReadOnlyScope } from "#/components/read-only-scope";
import { SidebarProvider, SidebarTrigger } from "#/components/ui/sidebar";
import { sessionOptions } from "#/features/auth-module/auth-hook";
import {
	hasPermission,
	routeModule,
} from "#/features/auth-module/auth-permissions";
import { companyTokenStore } from "#/stores/company-token.store";

export const Route = createFileRoute("/_app")({
	// Authentication uses the browser cookie and the branch token in sessionStorage.
	ssr: false,
	loader: async ({ context }) => {
		try {
			return await context.queryClient.fetchQuery(sessionOptions());
		} catch (error) {
			if (isAxiosError(error) && error.response?.status === 401) {
				context.queryClient.removeQueries({ queryKey: ["auth", "me"] });
				companyTokenStore.setState({ token: undefined });
				throw redirect({ to: "/login" });
			}
			throw error;
		}
	},
	component: RouteComponent,
});

function RouteComponent() {
	const session = Route.useLoaderData();
	const pathname = useLocation({ select: (location) => location.pathname });
	const isDetail = useMatches({
		select: (matches) =>
			matches.some((match) => match.routeId.endsWith("/$id")),
	});
	const module = routeModule(pathname);
	const readOnly =
		isDetail && (!module || !hasPermission(session, module, "PUT"));
	return (
		<SidebarProvider>
			<AppSidebar session={session} />
			<div className="relative min-w-0 flex-1 bg-background">
				<nav
					aria-label="Controles da navegação"
					className="absolute top-sm left-sm z-20"
				>
					<SidebarTrigger className="dark bg-background text-white rounded" />
				</nav>
				<ReadOnlyScope readOnly={readOnly}>
					{readOnly && (
						<output className="block px-xl pt-xl text-sm-body text-muted-foreground">
							Somente leitura
						</output>
					)}
					<Outlet />
				</ReadOnlyScope>
			</div>
		</SidebarProvider>
	);
}
