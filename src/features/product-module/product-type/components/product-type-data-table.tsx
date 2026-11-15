import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ContextMenuGroup, ContextMenuItem } from "#/components/ui/context-menu";
import type { ProductType } from "../product-type-type";
const helper = createColumnHelper<DataTableFeatures, ProductType>();
const columns = helper.columns([
  helper.accessor("type", { header: "Tipo", cell: info => info.getValue() ?? "—" }),
  helper.accessor("isSalable", { header: "Permite venda", cell: info => info.getValue() ? "Sim" : "Não" }),
]);
export function ProductTypeDataTable({ items }: { items: ProductType[] }) {
  const navigate = useNavigate();
  return <DataTable columns={columns} data={items} getRowId={item => item.id} renderContextMenu={item => <ContextMenuGroup><ContextMenuItem onClick={() => navigate({ to: "/tipo-produto/$id", params: { id: item.id } })}>Alterar tipo de produto</ContextMenuItem></ContextMenuGroup>} />;
}
