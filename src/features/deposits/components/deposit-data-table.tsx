import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Deposit = {
	id: string;
	name: string;
};

const deposits: Deposit[] = [
	{ id: "deposito-1", name: "Estoque principal" },
	{ id: "deposito-2", name: "Loja João Pessoa" },
	{ id: "deposito-3", name: "Assistência técnica" },
	{ id: "deposito-4", name: "Produtos em trânsito" },
];

const columnHelper = createColumnHelper<DataTableFeatures, Deposit>();

const columns = columnHelper.columns([
	columnHelper.accessor("name", {
		header: "Nome",
	}),
]);

export function DepositDataTable() {
	return (
		<DataTable
			columns={columns}
			data={deposits}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(deposit) => deposit.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar depósito</ContextMenuItem>
					<ContextMenuItem>Visualizar estoque</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
