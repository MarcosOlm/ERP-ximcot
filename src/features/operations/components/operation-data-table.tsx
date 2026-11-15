import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Operation = {
	id: string;
	name: string;
};

const operations: Operation[] = [
	{ id: "operacao-1", name: "Venda" },
	{ id: "operacao-2", name: "Devolução de venda" },
	{ id: "operacao-3", name: "Transferência entre depósitos" },
	{ id: "operacao-4", name: "Entrada de compra" },
];

const columnHelper = createColumnHelper<DataTableFeatures, Operation>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Nome",
	}),
]);

export function OperationDataTable() {
	return (
		<DataTable
			columns={columns}
			data={operations}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(operation) => operation.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar operação</ContextMenuItem>
					<ContextMenuItem>Visualizar movimentações</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
