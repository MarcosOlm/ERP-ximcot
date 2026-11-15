import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Order } from "#/features/order-module/order/order-type";
const helper = createColumnHelper<DataTableFeatures, Order>();
const columns = helper.columns([
	helper.accessor("orderNumber", { header: "Número" }),
	helper.accessor((row) => row.seller?.name ?? "—", {
		id: "seller",
		header: "Vendedor",
	}),
	helper.accessor((row) => row.client?.name ?? "—", {
		id: "client",
		header: "Cliente",
	}),
	helper.accessor(
		(row) =>
			row.orderItems.reduce(
				(total, item) =>
					total + item.quantity * (item.sellingPrice - item.discount),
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
]);
export function CashierOrderDataTable({ items }: { items: Order[] }) {
	const navigate = useNavigate();
	return (
		<DataTable
			columns={columns}
			data={items}
			getRowId={(item) => item.id}
			renderContextMenu={(item) => (
				<ContextMenuGroup>
					{!item.invoiceForeignId && (
						<ContextMenuItem
							onClick={() =>
								navigate({
									to: "/frente-caixa/faturar-pedido",
									search: { orderId: item.id },
								})
							}
						>
							Faturar pedido
						</ContextMenuItem>
					)}
					<ContextMenuItem
						onClick={() =>
							navigate({ to: "/orcamentos/$id", params: { id: item.id } })
						}
					>
						Ver orçamento
					</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
