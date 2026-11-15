import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { CashierSession } from "../cashier-session-type";
const helper = createColumnHelper<DataTableFeatures, CashierSession>();
const columns = helper.columns([
	helper.accessor("openInstant", { header: "Abertura" }),
	helper.accessor("closeInstant", {
		header: "Fechamento",
		cell: (info) => info.getValue() ?? "Em aberto",
	}),
	helper.accessor("money", {
		header: "Valor",
		cell: (info) =>
			info
				.getValue()
				.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
	}),
]);
export function CashierSessionDataTable({
	items,
}: {
	items: CashierSession[];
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
								to: "/frente-caixa/sessoes/$id",
								params: { id: item.id },
							})
						}
					>
						Alterar sessão
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
