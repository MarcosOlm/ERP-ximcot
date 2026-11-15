import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Debit = {
	invoiceNumber: string;
	invoiceDate: string;
	invoiceTotal: number;
};

const debits: Debit[] = [
	{
		invoiceNumber: "100",
		invoiceDate: "10/10/2026",
		invoiceTotal: 1250.9,
	},
	{
		invoiceNumber: "101",
		invoiceDate: "15/10/2026",
		invoiceTotal: 487.5,
	},
	{
		invoiceNumber: "102",
		invoiceDate: "20/10/2026",
		invoiceTotal: 3299.99,
	},
	{
		invoiceNumber: "103",
		invoiceDate: "25/10/2026",
		invoiceTotal: 860,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, Debit>();

const columns = columnHelper.columns([
	columnHelper.accessor("invoiceNumber", {
		header: "Número",
	}),
	columnHelper.accessor("invoiceDate", {
		header: "Data",
	}),
	columnHelper.accessor("invoiceTotal", {
		header: "Valor total",
		cell: (info) =>
			info.getValue().toLocaleString("pt-BR", {
				style: "currency",
				currency: "BRL",
			}),
	}),
]);

export function DebitDataTable() {
	return (
		<DataTable
			columns={columns}
			data={debits}
			emptyMessage="No results."
			getRowId={(debit) => debit.invoiceNumber}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar lançamento</ContextMenuItem>
					<ContextMenuItem>Visulisar pedido</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
