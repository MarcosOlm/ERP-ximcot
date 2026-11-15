import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ContextMenuGroup, ContextMenuItem } from "#/components/ui/context-menu";
import type { Company } from "../company-type";
const helper = createColumnHelper<DataTableFeatures, Company>();
const columns = helper.columns([
  helper.accessor("name", { header: "Nome", cell: info => info.getValue() ?? "—" }),
  helper.accessor("root", { header: "Documento", cell: info => info.getValue() ?? "—" }),
]);
export function CompanyDataTable({ items }: { items: Company[] }) {
  const navigate = useNavigate();
  return <DataTable columns={columns} data={items} getRowId={item => item.id} renderContextMenu={item => <ContextMenuGroup><ContextMenuItem onClick={() => navigate({ to: "/empresas/$id", params: { id: item.id } })}>Alterar empresa</ContextMenuItem></ContextMenuGroup>} />;
}
