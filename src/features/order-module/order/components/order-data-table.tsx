import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Order = {
	id: string;
	orderNumber: number;
	seller: string;
	client: string;
};

const orders: Order[] = [
	{ id: "order-1", orderNumber: 10, seller: "Marcos", client: "José Duarte" },
	{ id: "order-2", orderNumber: 11, seller: "João", client: "Eduarda Gomes" },
	{ id: "order-3", orderNumber: 12, seller: "Wesley", client: "Vinícius" },
	{ id: "order-4", orderNumber: 14, seller: "Kleber", client: "João Paulo" },
];

const columnHelper = createColumnHelper<DataTableFeatures, Order>();

const columns = columnHelper.columns([
	columnHelper.accessor("orderNumber", {
		header: "Número do orçamento",
	}),
	columnHelper.accessor("seller", {
		header: "Vendedor",
	}),
	columnHelper.accessor("client", {
		header: "Cliente",
	}),
]);

export function OrderDataTable() {
	return (
		<DataTable
			columns={columns}
			data={orders}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(order) => order.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar orçamento</ContextMenuItem>
					<ContextMenuItem>Copiar orçamento</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
