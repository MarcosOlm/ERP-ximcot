import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar } from "#/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "#/components/ui/sidebar";

export const Route = createFileRoute("/_app")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<SidebarProvider>
			<AppSidebar />
			<div className="relative min-w-0 flex-1 bg-background">
				<nav
					aria-label="Controles da navegação"
					className="absolute top-sm left-sm z-20"
				>
					<SidebarTrigger className="dark bg-background text-white rounded" />
				</nav>
				<Outlet />
			</div>
		</SidebarProvider>
	);
}
