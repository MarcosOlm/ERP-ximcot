import {
	createFileRoute,
	Outlet,
	redirect,
	useLocation,
	useMatches,
} from "@tanstack/react-router";
import { isAxiosError } from "axios";
import { AppSidebar } from "#/components/app-sidebar";
import { AccessDeniedError } from "#/components/errors/access-denied-error";
import { Forbidden } from "#/components/errors/forbidden";
import { MutationErrorScope } from "#/components/errors/mutation-error-scope";
import { SidebarProvider, SidebarTrigger } from "#/components/ui/sidebar";
import { sessionOptions } from "#/features/auth-module/auth-hook";
import {
	hasPermission,
	routeModule,
} from "#/features/auth-module/auth-permissions";
import type { UserSession } from "#/features/auth-module/auth-type";
import { companyTokenStore } from "#/stores/company-token.store";

export const Route = createFileRoute("/_app")({
	// Authentication uses the browser cookie and the branch token in sessionStorage.
	ssr: false,
	beforeLoad: async ({ context, location }) => {
		let session: UserSession;
		try {
			session = await context.queryClient.fetchQuery(sessionOptions());
		} catch (error) {
			if (isAxiosError(error) && error.response?.status === 401) {
				context.queryClient.removeQueries({ queryKey: ["auth", "me"] });
				companyTokenStore.setState({ token: undefined });
				throw redirect({ to: "/login" });
			}
			throw error;
		}
		const module = routeModule(location.pathname);
		if (module && !hasPermission(session, module, "GET")) {
			throw new AccessDeniedError("view");
		}
		if (
			module &&
			location.pathname.replace(/\/$/, "").endsWith("/cadastrar") &&
			!hasPermission(session, module, "POST")
		) {
			throw new AccessDeniedError("write");
		}
		return { session };
	},
	loader: ({ context }) => context.session,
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
	const token = companyTokenStore((state) => state.token);
	const canView = !module || hasPermission(session, module, "GET");
	const canCreate =
		!pathname.endsWith("/cadastrar") ||
		!module ||
		hasPermission(session, module, "POST");
	const billingOrder = pathname.startsWith("/frente-caixa/faturar-pedido/");
	const readOnly =
		isDetail &&
		(!module || !hasPermission(session, module, billingOrder ? "POST" : "PUT"));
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
				<MutationErrorScope key={`${pathname}:${token}`} readOnly={readOnly}>
					{readOnly && (
						<output className="block px-xl pt-xl text-sm-body text-muted-foreground">
							Somente leitura
						</output>
					)}
					{!canView ? (
						<Forbidden />
					) : !canCreate ? (
						<Forbidden reason="write" />
					) : (
						<Outlet />
					)}
				</MutationErrorScope>
			</div>
		</SidebarProvider>
	);
}
