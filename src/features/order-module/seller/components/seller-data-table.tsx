import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ContextMenuGroup, ContextMenuItem } from "#/components/ui/context-menu";
import type { Seller } from "../seller-type";
const helper = createColumnHelper<DataTableFeatures, Seller>();
const columns = helper.columns([
  helper.accessor("name", { header: "Nome", cell: info => info.getValue() ?? "—" }),
  helper.accessor("document", { header: "Documento", cell: info => info.getValue() ?? "—" }),
  helper.accessor("email", { header: "E-mail", cell: info => info.getValue() ?? "—" }),
  helper.accessor("telephone", { header: "Telefone", cell: info => info.getValue() ?? "—" }),
  helper.accessor("isEnable", { header: "Ativo", cell: info => info.getValue() ? "Sim" : "Não" }),
]);
export function SellerDataTable({ items }: { items: Seller[] }) {
  const navigate = useNavigate();
  return <DataTable columns={columns} data={items} getRowId={item => item.id} renderContextMenu={item => <ContextMenuGroup><ContextMenuItem onClick={() => navigate({ to: "/vendedor/$id", params: { id: item.id } })}>Alterar vendedor</ContextMenuItem></ContextMenuGroup>} />;
}
