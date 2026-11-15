import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

export type CreateOrderItem = {
	id: string;
	code: string;
	description: string;
	salePrice: number;
	quantity: number;
	total: number;
};

const orderItems: CreateOrderItem[] = [
	{
		id: "order-item-1",
		code: "PROD-001",
		description: "Capacete fechado preto fosco",
		salePrice: 349.9,
		quantity: 2,
		total: 699.8,
	},
	{
		id: "order-item-2",
		code: "PROD-002",
		description: "Óleo lubrificante 10W-40 1L",
		salePrice: 89.9,
		quantity: 4,
		total: 359.6,
	},
	{
		id: "order-item-3",
		code: "PROD-003",
		description: "Pneu traseiro 140/70-17",
		salePrice: 479,
		quantity: 1,
		total: 479,
	},
	{
		id: "order-item-4",
		code: "PROD-004",
		description: "Kit de transmissão completo",
		salePrice: 245,
		quantity: 2,
		total: 490,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, CreateOrderItem>();

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
	style: "currency",
	currency: "BRL",
});

const columns = columnHelper.columns([
	columnHelper.accessor("code", {
		header: "Código",
	}),
	columnHelper.accessor("description", {
		header: "Descrição",
	}),
	columnHelper.accessor("salePrice", {
		header: "Preço de venda",
		cell: (info) => currencyFormatter.format(info.getValue()),
	}),
	columnHelper.accessor("quantity", {
		header: "Quantidade",
	}),
	columnHelper.accessor("total", {
		header: "Total",
		cell: (info) => currencyFormatter.format(info.getValue()),
	}),
]);

type CreateOrderDataTableProps = {
	items?: CreateOrderItem[];
};

export function CreateOrderDataTable({
	items = orderItems,
}: CreateOrderDataTableProps) {
	return (
		<DataTable
			columns={columns}
			data={items}
			emptyMessage="Nenhum produto adicionado."
			getRowId={(orderItem) => orderItem.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar produto</ContextMenuItem>
					<ContextMenuItem>Remover produto</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
