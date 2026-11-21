import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Invoice } from "#/features/invoice-module/invoice/invoice-type";
const helper = createColumnHelper<DataTableFeatures, Invoice>();
const columns = helper.columns([
	helper.accessor("invoiceNumber", { header: "Documento" }),
	helper.accessor(
		(row) => (row.operation.isInput ? row.emitter.name : row.addressee.name),
		{ id: "partner", header: "Parceiro" },
	),
	helper.accessor(
		(row) =>
			row.invoiceItems.reduce(
				(total, item) => total + item.quantity * item.unitPrice,
				0,
			),
		{
			id: "total",
			header: "Total",
			cell: (info) =>
				info
					.getValue()
					.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
		},
	),
	helper.accessor((row) => row.payment?.paymentItems?.length ?? 0, {
		id: "installments",
		header: "Parcelas",
	}),
]);
export function InvoiceFinanceDataTable({ items }: { items: Invoice[] }) {
	const navigate = useNavigate();
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) => item.id}
			renderContextMenu={(item) => (
				<ContextMenuGroup>
					<ContextMenuItem
						onClick={() =>
							navigate({ to: "/lancamentos/$id", params: { id: item.id } })
						}
					>
						Abrir lançamento
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
