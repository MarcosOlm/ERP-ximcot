import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Invoice = {
	invoiceNumber: string;
	operation: string;
	client: string | null;
	manufactor: string | null;
	transporter: string | null;
};

const invoice: Invoice[] = [
	{
		invoiceNumber: "100",
		operation: "Vendas",
		client: "Bruno vergara",
		manufactor: null,
		transporter: "Correios",
	},
	{
		invoiceNumber: "101",
		operation: "Transf. entre filiais",
		client: "Filial 02",
		manufactor: null,
		transporter: "Latam",
	},
	{
		invoiceNumber: "102",
		operation: "Compra de mercadoria",
		client: null,
		manufactor: "YAMAHA",
		transporter: "Total via conect",
	},
	{
		invoiceNumber: "103",
		operation: "Transf. entre depósitos",
		client: null,
		manufactor: null,
		transporter: null,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, Invoice>();

const columns = columnHelper.columns([
	columnHelper.accessor("invoiceNumber", {
		header: "Número",
	}),
	columnHelper.accessor("operation", {
		header: "Operação",
	}),
	columnHelper.accessor("client", {
		header: "Cliente",
		cell: (info) => info.getValue() ?? "N/A",
	}),
	columnHelper.accessor("manufactor", {
		header: "Fabricante",
		cell: (info) => info.getValue() ?? "N/A",
	}),
	columnHelper.accessor("transporter", {
		header: "Transportador",
		cell: (info) => info.getValue() ?? "N/A",
	}),
]);

export function InvoicesDataTable() {
	return (
		<DataTable
			columns={columns}
			data={invoice}
			emptyMessage="No results."
			getRowId={(invoiceItem) => invoiceItem.invoiceNumber}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar lançamento</ContextMenuItem>
					<ContextMenuItem>Visulisar pedido</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
