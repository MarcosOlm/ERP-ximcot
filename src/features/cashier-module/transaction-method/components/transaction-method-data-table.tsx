import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { TransactionMethod } from "../transaction-method-type";
const helper = createColumnHelper<DataTableFeatures, TransactionMethod>();
const columns = helper.columns([
	helper.accessor("name", {
		header: "Nome",
		cell: (info) => info.getValue() ?? "—",
	}),
	helper.accessor("isIncome", {
		header: "Entrada",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
	helper.accessor("isNegative", {
		header: "Valor negativo",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
]);
export function TransactionMethodDataTable({
	items,
}: {
	items: TransactionMethod[];
}) {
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
							navigate({
								to: "/frente-caixa/tipos-movimentacao/$id",
								params: { id: item.id },
							})
						}
					>
						Alterar tipo de movimentação
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
