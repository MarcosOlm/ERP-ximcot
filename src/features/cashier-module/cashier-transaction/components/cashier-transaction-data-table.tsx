import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { CashierTransaction } from "../cashier-transaction-type";
import { formatInstant } from "#/lib/format-instant";
const helper = createColumnHelper<DataTableFeatures, CashierTransaction>();
const columns = helper.columns([
	helper.accessor("instant", {
		header: "Data",
		cell: (info) => formatInstant(info.getValue()),
	}),
	helper.accessor("value", {
		header: "Valor",
		cell: (info) =>
			info
				.getValue()
				.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
	}),
	helper.accessor("transactionMethodForeignId", { header: "Tipo" }),
]);
export function CashierTransactionDataTable({
	items,
	methods,
}: {
	items: CashierTransaction[];
	methods: { id: string; name: string }[];
}) {
	return (
		<DataTable
			columns={columns}
			data={items}
			renderCell={(cell, content) =>
				cell.column.id === "transactionMethodForeignId"
					? (methods.find(
							(method) =>
								method.id === cell.row.original.transactionMethodForeignId,
						)?.name ?? content)
					: content
			}
			getRowId={(item) => item.id}
			renderContextMenu={() => (
				<ContextMenuGroup>
					<ContextMenuItem disabled>Movimentação registrada</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
