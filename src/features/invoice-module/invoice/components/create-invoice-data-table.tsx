import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Invoice } from "../invoice-type";

type Item = Invoice["invoiceItems"][number];
const helper = createColumnHelper<DataTableFeatures, Item>();
const columns = helper.columns([
	helper.accessor((row) => row.deposit.name, {
		id: "deposit",
		header: "Depósito",
	}),
	helper.accessor((row) => row.product.code, { id: "code", header: "Código" }),
	helper.accessor((row) => row.product.description, {
		id: "description",
		header: "Descrição",
	}),
	helper.accessor("quantity", { header: "Quantidade" }),
	helper.accessor("unitPrice", {
		header: "Preço unitário",
		cell: (info) =>
			info
				.getValue()
				.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
	}),
	helper.accessor("icms", { header: "ICMS" }),
	helper.accessor("ipi", { header: "IPI" }),
]);
export function CreateInvoicesDataTable({
	items,
	onEdit,
}: {
	items: Item[];
	onEdit: (item: Item) => void;
}) {
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) => item.id}
			renderContextMenu={(item) => (
				<ContextMenuGroup>
					<ContextMenuItem onClick={() => onEdit(item)}>
						Alterar item
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
