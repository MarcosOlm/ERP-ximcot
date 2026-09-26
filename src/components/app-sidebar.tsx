import { BuildingsIcon, UserIcon } from "@phosphor-icons/react";
import { ChangeCompanyDrawer } from "./change-company-drawer";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuAction,
	SidebarMenuButton,
	SidebarMenuItem,
} from "./ui/sidebar";

const navigation = ["Visão geral", "Produtos", "Vendas", "Clientes"];

export function AppSidebar() {
	return (
		<Sidebar className="border-0" collapsible="offcanvas">
			<SidebarHeader className="px-xl pt-[calc(var(--space-xl)*1.5)] pb-0">
				<h1 className="text-lg-display text-sidebar-foreground">Multi ERP</h1>
			</SidebarHeader>

			<SidebarContent className="pt-xl">
				<SidebarGroup className="px-xl py-0">
					<SidebarGroupLabel className="h-auto px-0 pb-md text-md-body font-medium tracking-[0.04em] text-sidebar-foreground/45 uppercase">
						Gestão
					</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu className="gap-sm">
							{navigation.map((item, index) => (
								<SidebarMenuItem key={item}>
									<SidebarMenuButton
										className="h-xl px-0 text-sm-body font-normal text-sidebar-foreground/55 hover:bg-transparent hover:text-sidebar-foreground data-active:bg-transparent data-active:font-normal data-active:text-sidebar-foreground"
										isActive={index === 0}
									>
										<span>{item}</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter className="border-t border-sidebar-border p-md">
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							className="h-auto min-h-xl gap-md p-0 pr-xl hover:bg-transparent data-active:bg-transparent data-active:text-sidebar-foreground"
							size="lg"
						>
							<span className="flex size-xl shrink-0 items-center justify-center bg-sidebar-accent text-sidebar-foreground">
								<UserIcon className="size-md" weight="duotone" />
							</span>
							<span className="min-w-0 flex-1 leading-tight">
								<span className="block truncate text-sm-body font-medium text-sidebar-foreground">
									joaomarcos.tocmix
								</span>
								<span className="mt-0.5 block truncate text-xs text-sidebar-foreground/50">
									MUSICPRO JP
								</span>
							</span>
						</SidebarMenuButton>
						<ChangeCompanyDrawer>
							<SidebarMenuAction
								aria-label="Trocar empresa"
								className="top-1/2 right-0 size-xl w-xl -translate-y-1/2 text-sidebar-foreground/55 hover:bg-sidebar-accent hover:text-sidebar-foreground"
							>
								<BuildingsIcon className="w-2xs h-2xs" weight="duotone" />
							</SidebarMenuAction>
						</ChangeCompanyDrawer>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
