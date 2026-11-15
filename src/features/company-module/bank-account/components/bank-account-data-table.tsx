import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ContextMenuGroup, ContextMenuItem } from "#/components/ui/context-menu";
import type { BankAccount } from "../bank-account-type";
const helper = createColumnHelper<DataTableFeatures, BankAccount>();
const columns = helper.columns([
  helper.accessor("bank", { header: "Banco", cell: info => info.getValue() ?? "—" }),
]);
export function BankAccountDataTable({ items }: { items: BankAccount[] }) {
  const navigate = useNavigate();
  return <DataTable columns={columns} data={items} getRowId={item => item.id} renderContextMenu={item => <ContextMenuGroup><ContextMenuItem onClick={() => navigate({ to: "/conta-bancaria/$id", params: { id: item.id } })}>Alterar conta bancária</ContextMenuItem></ContextMenuGroup>} />;
}
