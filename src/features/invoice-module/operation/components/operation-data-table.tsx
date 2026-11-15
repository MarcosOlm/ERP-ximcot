import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { ContextMenuGroup, ContextMenuItem } from "#/components/ui/context-menu";
import type { Operation } from "../operation-type";
const helper = createColumnHelper<DataTableFeatures, Operation>();
const columns = helper.columns([
  helper.accessor("name", { header: "Nome", cell: info => info.getValue() ?? "—" }),
  helper.accessor("isInput", { header: "Entrada", cell: info => info.getValue() ? "Sim" : "Não" }),
]);
export function OperationDataTable({ items }: { items: Operation[] }) {
  const navigate = useNavigate();
  return <DataTable columns={columns} data={items} getRowId={item => item.id} renderContextMenu={item => <ContextMenuGroup><ContextMenuItem onClick={() => navigate({ to: "/operacoes/$id", params: { id: item.id } })}>Alterar operação</ContextMenuItem></ContextMenuGroup>} />;
}
