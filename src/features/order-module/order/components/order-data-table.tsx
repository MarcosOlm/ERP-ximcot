import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import type { Order } from "../order-type";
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
	helper.accessor((row) => row.orderItems.length, {
		id: "items",
		header: "Itens",
	}),
]);
export function OrderDataTable({ items }: { items: Order[] }) {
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
							navigate({ to: "/orcamentos/$id", params: { id: item.id } })
						}
					>
						Alterar orçamento
					</ContextMenuItem>
					{item.orderItems.map((line) => (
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
