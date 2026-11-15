import { useQuery } from "@tanstack/react-query";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable, type DataTableFeatures } from "#/components/data-table";
import { Button } from "#/components/ui/button";
import {
	ContextMenuGroup,
	ContextMenuItem,
} from "#/components/ui/context-menu";
import { productTypesOptions } from "#/features/product-module/product-type/product-type-hook";
import type { ProductType } from "#/features/product-module/product-type/product-type-type";

const columnHelper = createColumnHelper<DataTableFeatures, ProductType>();

const columns = columnHelper.columns([
	columnHelper.accessor("type", { header: "Tipo" }),
	columnHelper.accessor("isSalable", {
		header: "Permite venda",
		cell: (info) => (info.getValue() ? "Sim" : "Não"),
	}),
]);

export function ProductTypeDataTable() {
	const productTypesQuery = useQuery(productTypesOptions());

	if (productTypesQuery.isPending) {
		return (
			<output className="animate-pulse text-sm-body">
				Carregando tipos de produto...
			</output>
		);
	}

	if (productTypesQuery.isError) {
		return (
			<div className="grid gap-md" role="alert">
				<p className="text-sm-body text-destructive">
					Não foi possível carregar os tipos de produto.
				</p>
				<Button
					className="w-fit rounded"
					onClick={() => productTypesQuery.refetch()}
					type="button"
					variant="outline"
				>
					Tentar novamente
				</Button>
			</div>
		);
	}

	return (
		<DataTable
			columns={columns}
			data={productTypesQuery.data.productTypes}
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
