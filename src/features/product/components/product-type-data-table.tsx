import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";

type ProductType = {
	id: string;
	type: string;
	isSalable: boolean;
};

const productTypes: ProductType[] = [
	{ id: "tipo-produto-1", type: "Mercadoria para revenda", isSalable: true },
	{ id: "tipo-produto-2", type: "Matéria-prima", isSalable: false },
	{ id: "tipo-produto-3", type: "Serviço", isSalable: true },
	{ id: "tipo-produto-4", type: "Uso e consumo", isSalable: false },
];

const columnHelper = createColumnHelper<DataTableFeatures, ProductType>();

const columns = columnHelper.columns([
	columnHelper.accessor("type", { header: "Tipo" }),
	columnHelper.accessor("isSalable", {
		header: "Permite venda",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
]);

export function ProductTypeDataTable() {
	return (
		<DataTable
			columns={columns}
			data={productTypes}
			emptyMessage="Nenhum resultado encontrado."
			getRowId={(productType) => productType.id}
			renderContextMenu={(_item) => (
				<ContextMenuGroup>
					<ContextMenuItem>Alterar tipo de produto</ContextMenuItem>
				</ContextMenuGroup>
			)}
		/>
	);
}
