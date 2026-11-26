import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { useReadOnly } from "#/components/read-only-scope";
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
	onDelete,
	disabled = false,
}: {
	items: Item[];
	onEdit: (item: Item) => void;
	onDelete?: (item: Item) => void;
	disabled?: boolean;
}) {
	const readOnly = useReadOnly();
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) => item.id}
			renderContextMenu={(item) =>
				!readOnly && (onEdit || onDelete) ? (
					<ContextMenuGroup>
						{onEdit && (
							<ContextMenuItem disabled={disabled} onClick={() => onEdit(item)}>
								Alterar item
							</ContextMenuItem>
						)}
						{onDelete && (
							<ContextMenuItem
								variant="destructive"
								disabled={disabled || !item.id}
								onClick={() => onDelete(item)}
							>
								Excluir item
							</ContextMenuItem>
						)}
					</ContextMenuGroup>
				) : null
			}
		/>
	);
}
