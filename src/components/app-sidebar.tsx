import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

const navigation = ["Visão geral", "Produtos", "Vendas", "Clientes"];

export function AppSidebar() {
  return (
    <Sidebar className="border-0" collapsible="offcanvas">
      <SidebarHeader className="px-xl pt-[calc(var(--space-xl)*1.5)] pb-0">
        <h1 className="text-lg-display text-sidebar-foreground">multi ERP</h1>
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
    </Sidebar>
  );
}
