import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type Products = {
	code: string;
	description: string;
	price: number;
};

const products: Products[] = [
	{
		code: "1010",
		description: "MIC. DYLAN UDX-06",
		price: 1200,
	},
	{
		code: "2020",
		description: "CX. YAMAHA DBR 15",
		price: 4999,
	},
	{
		code: "3030",
		description: "MESA YAMAHA DM7",
		price: 189999,
	},
	{
		code: "4040",
		description: "VIOLINO MARQUES CL500",
		price: 1199,
	},
];

const columnHelper = createColumnHelper<DataTableFeatures, Products>();

const columns = columnHelper.columns([
	columnHelper.accessor("code", {
		header: "Código",
	}),
	columnHelper.accessor("description", {
		header: "Descrição",
	}),
	columnHelper.accessor("price", {
		header: "Preço",
	}),
]);

export function ProductDataTable() {
	return (
		<DataTable
			columns={columns}
			data={products}
			emptyMessage="No results."
			getRowId={(product) => product.code}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar produto</ContextMenuItem>
					<ContextMenuItem>Visulisar estoque integrado</ContextMenuItem>
					<ContextMenuItem>Histórico do produto</ContextMenuItem>
					<ContextMenuItem>Calcular preço de venda</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
