import {
	BuildingsIcon,
	SignOutIcon,
	SparkleIcon,
	UserIcon,
} from "@phosphor-icons/react";
import { Link, type ToOptions } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { AssistantChat } from "#/features/artificial-intelligence-module/assistant-chat";
import { useLogout } from "#/features/auth-module/auth-hook";
import {
	canViewRoute,
	hasPermission,
} from "#/features/auth-module/auth-permissions";
import type { UserSession } from "#/features/auth-module/auth-type";
import { getCompanyFromToken } from "#/features/auth-module/company-token";
import { companyTokenStore } from "#/stores/company-token.store";
import { ChangeCompanyDrawer } from "./change-company-drawer";
import { Button } from "./ui/button";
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
	useSidebar,
} from "./ui/sidebar";

type SidebarItems = {
	link: string;
	nav: ToOptions;
};

type SidebarNavigationGroup = {
	title: string;
	items: SidebarItems[];
};

const navigation: SidebarNavigationGroup[] = [
	{
		title: "CRM",
		items: [
			{
				link: "Usuários",
				nav: {
					to: "/usuarios",
				},
			},
			{
				link: "Colaborador",
				nav: {
					to: "/colaboradores",
				},
			},
			{
				link: "Vendedores",
				nav: {
					to: "/vendedor",
				},
			},
			{
				link: "Empresas",
				nav: {
					to: "/empresas",
				},
			},
			{
				link: "Filiais",
				nav: {
					to: "/filiais",
				},
			},
			{
				link: "Conta Bancaria",
				nav: {
					to: "/conta-bancaria",
				},
			},
		],
	},
	{
		title: "Estoque",
		items: [
			{
				link: "Lançamentos",
				nav: {
					to: "/lancamentos",
				},
			},
			{
				link: "Produtos",
				nav: {
					to: "/produtos",
				},
			},
			{
				link: "Tipo de produto",
				nav: {
					to: "/tipo-produto",
				},
			},
			{
				link: "Depósitos",
				nav: {
					to: "/depositos",
				},
			},
			{
				link: "Operações",
				nav: {
					to: "/operacoes",
				},
			},
		],
	},
	{
		title: "Vendas",
		items: [
			{
				link: "Pedidos",
				nav: {
					to: "/pedido",
				},
			},
			{
				link: "Tipos de movimentação",
				nav: { to: "/frente-caixa/tipos-movimentacao" },
			},
			{
				link: "Frente de caixa",
				nav: {
					to: "/frente-caixa",
				},
			},
			{
				link: "Controle de caixa",
				nav: {
					to: "/frente-caixa/sessoes",
				},
			},
		],
	},
	{
		title: "Financeiro",
		items: [
			{ link: "Formas de pagamento", nav: { to: "/formas-pagamento" } },
			{
				link: "Contas a pagar",
				nav: {
					to: "/contas-pagar",
				},
			},
			{
				link: "Contas a receber",
				nav: {
					to: "/contas-receber",
				},
			},
		],
	},
];

export function AppSidebar({ session }: { session: UserSession }) {
	const logout = useLogout();
	const [chatOpen, setChatOpen] = useState(false);
	const chatTriggerRef = useRef<HTMLButtonElement>(null);
	const { setOpenMobile } = useSidebar();
	const token = companyTokenStore((state) => state.token);
	const currentCompany = useMemo(() => getCompanyFromToken(token), [token]);
	const canUseAi = hasPermission(session, "IA", "GET") && !!currentCompany;
	const visibleNavigation = navigation
		.map((group) => ({
			...group,
			items: group.items.filter((item) =>
				canViewRoute(session, item.nav.to ?? ""),
			),
		}))
		.filter((group) => group.items.length > 0);
	return (
		<>
			<Sidebar className="border-0" collapsible="offcanvas">
				<SidebarHeader className="px-xl pt-[calc(var(--space-xl)*1.5)] pb-0">
					<div className="flex items-center justify-between gap-sm">
						<h1 className="text-lg-display text-sidebar-foreground">
							<Link
								to="/home"
								className="rounded focus-visible:outline focus-visible:outline-ring"
								aria-label="Multi ERP — início"
							>
								Multi ERP
							</Link>
						</h1>
						{canUseAi && (
							<Button
								ref={chatTriggerRef}
								type="button"
								size="icon"
								aria-label="Abrir conversa com a IA"
								title="Assistente IA"
								aria-haspopup="dialog"
								aria-expanded={chatOpen}
								aria-controls={chatOpen ? "erp-assistant-chat" : undefined}
								className="text-sidebar-foreground/55 hover:bg-sidebar-accent hover:text-sidebar-foreground"
								onClick={() => {
									setOpenMobile(false);
									setChatOpen((open) => !open);
								}}
							>
								<SparkleIcon weight="duotone" aria-hidden="true" />
							</Button>
						)}
					</div>
				</SidebarHeader>

				<SidebarContent className="pt-md">
					<SidebarGroup className="px-xl py-0">
						{visibleNavigation.map((sidebarGroup) => (
							<div className="flex flex-col mb-5" key={sidebarGroup.title}>
								<SidebarGroupLabel className="h-auto px-0 pb-sm text-md-body font-medium tracking-[0.04em] text-sidebar-foreground/45 uppercase">
									{sidebarGroup.title}
								</SidebarGroupLabel>
								<SidebarGroupContent>
									<SidebarMenu className="gap-xs">
										{sidebarGroup.items.map((sidebarItem) => (
											<Link key={sidebarItem.link} {...sidebarItem.nav}>
												<SidebarMenuItem>
													<SidebarMenuButton className="h-xl px-1 text-sm-body font-normal text-sidebar-foreground/55 hover:bg-transparent hover:text-sidebar-foreground data-active:bg-transparent data-active:font-normal data-active:text-sidebar-foreground">
														<span>{sidebarItem.link}</span>
													</SidebarMenuButton>
												</SidebarMenuItem>
											</Link>
										))}
									</SidebarMenu>
								</SidebarGroupContent>
							</div>
						))}
					</SidebarGroup>
				</SidebarContent>

				<SidebarFooter className="border-t border-sidebar-border p-md">
					<SidebarMenu>
						<SidebarMenuItem>
							<div className="flex items-center h-auto min-h-xl gap-md p-0 pr-[calc(var(--space-xl)*2)] hover:bg-transparent data-active:bg-transparent data-active:text-sidebar-foreground">
								<span className="flex size-xl shrink-0 items-center justify-center bg-sidebar-accent text-sidebar-foreground rounded">
									<UserIcon className="size-md" weight="duotone" />
								</span>
								<span className="min-w-0 flex-1 leading-tight">
									<span className="block truncate text-sm-body font-medium text-sidebar-foreground">
										{session.username}
									</span>
									<span className="mt-0.5 block truncate text-xs text-sidebar-foreground/50">
										{currentCompany?.companyName ?? "Empresa não identificada"}
									</span>
								</span>
							</div>
							<ChangeCompanyDrawer>
								<SidebarMenuAction
									aria-label="Trocar empresa"
									className="top-1/2 right-xl size-xl w-xl -translate-y-1/2 rounded text-sidebar-foreground/55 hover:bg-sidebar-accent hover:text-sidebar-foreground"
								>
									<BuildingsIcon className="w-2xs h-2xs" weight="duotone" />
								</SidebarMenuAction>
							</ChangeCompanyDrawer>
							<SidebarMenuAction
								aria-label="Sair"
								title="Sair"
								disabled={logout.isPending}
								onClick={() => logout.mutate()}
								className="top-1/2 right-0 size-xl w-xl -translate-y-1/2 rounded text-sidebar-foreground/55 hover:bg-sidebar-accent hover:text-sidebar-foreground"
							>
								<SignOutIcon className="size-md" weight="duotone" />
							</SidebarMenuAction>
						</SidebarMenuItem>
					</SidebarMenu>
					{logout.isError && (
						<p role="alert" className="text-xs text-destructive">
							Não foi possível sair. Tente novamente.
						</p>
					)}
				</SidebarFooter>
			</Sidebar>
			{canUseAi && currentCompany && (
				<AssistantChat
					key={`${session.username}:${token}`}
					open={chatOpen}
					onOpenChange={setChatOpen}
					companyName={currentCompany.companyName}
					branchName={currentCompany.name}
					triggerRef={chatTriggerRef}
				/>
			)}
		</>
	);
}
