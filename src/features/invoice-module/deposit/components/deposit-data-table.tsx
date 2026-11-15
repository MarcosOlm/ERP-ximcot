import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ContextMenuGroup, ContextMenuItem } from "#/components/ui/context-menu";
import type { Deposit } from "../deposit-type";
const helper = createColumnHelper<DataTableFeatures, Deposit>();
const columns = helper.columns([
  helper.accessor("name", { header: "Nome", cell: info => info.getValue() ?? "—" }),
]);
export function DepositDataTable({ items }: { items: Deposit[] }) {
  const navigate = useNavigate();
  return <DataTable columns={columns} data={items} getRowId={item => item.id} renderContextMenu={item => <ContextMenuGroup><ContextMenuItem onClick={() => navigate({ to: "/depositos/$id", params: { id: item.id } })}>Alterar depósito</ContextMenuItem></ContextMenuGroup>} />;
}
