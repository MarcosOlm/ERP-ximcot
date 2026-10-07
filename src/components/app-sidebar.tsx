import { BuildingsIcon, UserIcon } from "@phosphor-icons/react";
import { Link, type ToOptions } from "@tanstack/react-router";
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
        link: "Colaborador",
        nav: {
          to: "/colaboradores",
        },
      },
      {
        link: "Empresas",
        nav: {
          to: "/empresas",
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
        link: "Orçamentos",
        nav: {
          to: "/orcamentos",
        },
      },
    ],
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="border-0" collapsible="offcanvas">
      <SidebarHeader className="px-xl pt-[calc(var(--space-xl)*1.5)] pb-0">
        <h1 className="text-lg-display text-sidebar-foreground">Multi ERP</h1>
      </SidebarHeader>

      <SidebarContent className="pt-xl">
        <SidebarGroup className="px-xl py-0">
          {navigation.map((sidebarGroup) => (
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
