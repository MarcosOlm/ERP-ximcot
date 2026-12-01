import { useNavigate } from "@tanstack/react-router";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Invoice } from "../invoice-type";

const helper = createColumnHelper<DataTableFeatures, Invoice>();
const columns = helper.columns([
	helper.accessor("invoiceNumber", { header: "Número" }),
	helper.accessor((row) => row.operation?.name ?? "—", {
		id: "operation",
		header: "Operação",
	}),
	helper.accessor((row) => row.operation?.isInput, {
		id: "direction",
		header: "Movimento",
		cell: (info) => (info.getValue() ? "Entrada" : "Saída"),
	}),
	helper.accessor(
		(row) =>
			row.partner?.name ??
			(row.operation?.isInput ? row.emitter?.name : row.addressee?.name) ??
			"—",
		{
			id: "partner",
			header: "Cliente/Fornecedor",
		},
	),
	helper.accessor((row) => row.transporter?.name ?? "—", {
		id: "transporter",
		header: "Transportadora",
	}),
	helper.accessor((row) => row.invoiceItems?.length ?? 0, {
		id: "items",
		header: "Itens",
	}),
]);
export function InvoicesDataTable({ invoices }: { invoices: Invoice[] }) {
	const navigate = useNavigate();
	return (
		<DataTable
			columns={columns}
			data={invoices}
			getRowId={(item) => item.id}
			renderContextMenu={(item) => (
				<ContextMenuGroup>
					<ContextMenuItem
						onClick={() =>
							navigate({ to: "/lancamentos/$id", params: { id: item.id } })
						}
					>
						Alterar lançamento
					</ContextMenuItem>
					{item.invoiceItems?.map((line) => (
						<ContextMenuItem
							key={line.id}
							onClick={() =>
								navigate({
									to: "/produtos/$id",
									params: { id: line.product.id },
								})
							}
						>
							Ver produto {line.product.code}
						</ContextMenuItem>
					))}
				</ContextMenuGroup>
			)}
		/>
	);
}
