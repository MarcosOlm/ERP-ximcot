import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { useReadOnly } from "#/components/read-only-scope";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Payment } from "../../payment/payment-type";

type PaymentItem = Payment["paymentItems"][number];

const helper = createColumnHelper<DataTableFeatures, PaymentItem>();
const columns = helper.columns([
	helper.accessor("paymentDate", {
		header: "Data",
		cell: (info) => info.getValue().slice(0, 10).split("-").reverse().join("/"),
	}),
	helper.accessor("installmentPrice", {
		header: "Valor",
		cell: (info) =>
			info
				.getValue()
				.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
	}),
	helper.accessor("paymentMethodForeignId", {
		id: "method",
		header: "Tipo de pagamento",
	}),
	helper.accessor("isPaid", {
		header: "Situação",
		cell: (info) => (info.getValue() === "true" ? "Pago" : "Pendente"),
	}),
]);

export function PaymentItemsDataTable({
	items,
	onEdit,
	onDelete,
	disabled = false,
	methods,
}: {
	items: PaymentItem[];
	methods: { id: string; method: string }[];
	onEdit?: (item: PaymentItem) => void;
	onDelete?: (item: PaymentItem) => void;
	disabled?: boolean;
}) {
	const readOnly = useReadOnly();
	return (
		<DataTable
			columns={columns}
			data={items}
			renderCell={(cell, content) =>
				cell.column.id === "method"
					? (methods.find(
							(method) =>
								method.id === cell.row.original.paymentMethodForeignId,
						)?.method ?? "—")
					: content
			}
			getRowId={(item) => item.id}
			renderContextMenu={(item) =>
				!readOnly && (onEdit || onDelete) ? (
					<ContextMenuGroup>
						{onEdit && (
							<ContextMenuItem disabled={disabled} onClick={() => onEdit(item)}>
								Alterar parcela
							</ContextMenuItem>
						)}
						{onDelete && (
							<ContextMenuItem
								variant="destructive"
								disabled={disabled}
								onClick={() => onDelete(item)}
							>
								Excluir parcela
							</ContextMenuItem>
						)}
					</ContextMenuGroup>
				) : null
			}
		/>
	);
}
